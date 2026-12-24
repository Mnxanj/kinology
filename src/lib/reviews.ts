import { promises as fs } from 'fs';
import path from 'path';

export type Review = {
  id: string;
  name: string;
  city: string;
  rating: 1 | 2 | 3 | 4 | 5;
  text: string;
  date: string;
  photo?: string;
};

type ReviewsFile = { reviews: Review[] };

const DATA_PATH = path.join(process.cwd(), 'data', 'reviews.json');

async function readFile(): Promise<ReviewsFile> {
  try {
    const raw = await fs.readFile(DATA_PATH, 'utf8');
    const data = JSON.parse(raw) as ReviewsFile;
    if (!Array.isArray(data.reviews)) return { reviews: [] };
    return data;
  } catch {
    return { reviews: [] };
  }
}

export async function getReviews(): Promise<Review[]> {
  const data = await readFile();
  return data.reviews.slice().sort((a, b) => (b.date || '').localeCompare(a.date || ''));
}

export async function saveReviews(reviews: Review[]): Promise<void> {
  await fs.mkdir(path.dirname(DATA_PATH), { recursive: true });
  await fs.writeFile(
    DATA_PATH,
    JSON.stringify({ reviews }, null, 2),
    'utf8'
  );
}

export async function addReview(input: Omit<Review, 'id' | 'date'>): Promise<Review> {
  const data = await readFile();
  const id = 'r' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  const now = new Date().toISOString().slice(0, 10);
  const review: Review = { ...input, id, date: now };
  data.reviews.unshift(review);
  await saveReviews(data.reviews);
  return review;
}

export async function deleteReview(id: string): Promise<boolean> {
  const data = await readFile();
  const before = data.reviews.length;
  data.reviews = data.reviews.filter((r) => r.id !== id);
  if (data.reviews.length === before) return false;
  await saveReviews(data.reviews);
  return true;
}