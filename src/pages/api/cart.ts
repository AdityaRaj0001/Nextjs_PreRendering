// pages/api/cart.ts

import type { NextApiRequest, NextApiResponse } from 'next';

type Data = {
  count: number;
}

// Simulates fetching a dynamic cart count (e.g., from a user session)
export default function handler(
  req: NextApiRequest,
  res: NextApiResponse<Data>
) {
  // In a real app, you would read a user cookie here to get a personalized count.
  // For practice, we'll return a hardcoded count.
  res.status(200).json({ count: 5 });
}