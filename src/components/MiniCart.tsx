// components/MiniCart.tsx

import useSWR from 'swr';

// Define the shape of the data we expect from the API
interface CartData {
  count: number;
}

// The core fetcher function: SWR needs this to know how to fetch data
const fetcher = (url: string) => fetch(url).then(res => res.json());

export default function MiniCart() {
  // useSWR handles the fetch, caching, revalidation, and loading/error states
  const { data, error, isLoading } = useSWR<CartData>('/api/cart', fetcher);

  // 1. Handle Error State
  if (error) {
    return (
      <div style={{ color: 'red', padding: '5px', border: '1px solid #ccc' }}>
        🛒 Cart Error!
      </div>
    );
  }

  // 2. Handle Loading State (The 'Stale' part of SWR)
  // If no data is available (first load), show the loading state.
  if (isLoading || !data) {
    return (
      <div style={{ padding: '5px', border: '1px solid #ccc' }}>
        🛒 Loading...
      </div>
    );
  }

  // 3. Display Final Data (The 'Revalidate' part updates this seamlessly)
  return (
    <div style={{ padding: '5px', border: '1px solid black', fontWeight: 'bold' }}>
      🛒 Cart Items: <span>{data.count}</span>
    </div>
  );
}