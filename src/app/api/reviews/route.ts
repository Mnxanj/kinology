import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { getReviews, addReview } from '@/lib/reviews';

export async function GET() {
  const reviews = await getReviews();
  return NextResponse.json({ reviews });
}

export async function POST(req: Request) {
  try {
    const body = await req.json().catch(() => null);
    if (!body || typeof body !== 'object') {
      return NextResponse.json({ error: 'Некорректный запрос' }, { status: 400 });
    }

    const name = String(body.name ?? '').trim();
    const city = String(body.city ?? '').trim();
    const text = String(body.text ?? '').trim();
    const ratingNum = Number(body.rating ?? 0);
    const photo = String(body.photo ?? '').trim();

    if (!name || !city || !text) {
      return NextResponse.json({ error: 'Заполните имя, город и текст отзыва' }, { status: 400 });
    }
    if (name.length > 100 || city.length > 100 || text.length > 1000) {
      return NextResponse.json({ error: 'Слишком длинное значение' }, { status: 400 });
    }
    if (!(ratingNum >= 1 && ratingNum <= 5)) {
      return NextResponse.json({ error: 'Оценка должна быть от 1 до 5' }, { status: 400 });
    }

    const review = await addReview({
      name,
      city,
      rating: Math.round(ratingNum) as 1 | 2 | 3 | 4 | 5,
      text,
      photo: photo || undefined,
    });

    try { revalidatePath('/'); } catch {}

    return NextResponse.json({ ok: true, review }, { status: 201 });
  } catch (err) {
    console.error('[api/reviews] Error:', err);
    return NextResponse.json({ error: 'Не удалось сохранить отзыв' }, { status: 500 });
  }
}