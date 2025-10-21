// components/RandomProductLink.tsx

import Link from 'next/link';
import { useState, useEffect } from 'react';

export default function RandomProductLink() {
  // 1. Initialize with an empty string or null to avoid server rendering Math.random()
  const [randomId, setRandomId] = useState<number | null>(null);

  // 2. Run the random generation ONLY on the client after mounting (hydration)
  useEffect(() => {
    const id = Math.floor(Math.random() * 10) + 1;
    setRandomId(id);
  }, []); // Run only once on mount

  // 3. Render the link only when the client-side ID is ready
  if (randomId === null) {
    return <span>Products</span>; // Or a simple placeholder link
  }

  return (
    <Link href={`/products/${randomId}`}>Products</Link>
  );
}