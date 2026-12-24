import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { deleteReview } from '@/lib/reviews';

type Params = { params: Promise<{ id: string }> };

export async function DELETE(_req: Request, { params }: Params) {
  const { id } = await params;
  const ok = await deleteReview(id);
  if (!ok) {
    return NextResponse.json({ error: 'Отзыв не найден' }, { status: 404 });
  }
  try { revalidatePath('/'); } catch {}
  return NextResponse.json({ ok: true });
}