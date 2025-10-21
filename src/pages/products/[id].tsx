import { GetStaticProps, GetStaticPaths, NextPage } from 'next';
import { ParsedUrlQuery } from 'querystring';

// 1. Define Types for data and URL parameters
interface Product {
  id: number;
  title: string;
  body: string;
}

interface ProductProps {
  product: Product;
  fetchTime: string; // Time when data was fetched on the server
}

interface IParams extends ParsedUrlQuery {
  id: string; // The dynamic part of the URL: [id]
}

// 2. THE PAGE COMPONENT
const ProductPage: NextPage<ProductProps> = ({ product, fetchTime }) => {
  // Handles the fallback state (when a page is built on-demand)
  if (!product) return <h1>Loading...</h1>; 
  
  return (
    <div>
      <h1>Product Detail (ISR - Revalidates every 60s)</h1>
      <p>Content was Last Fetched at: **{fetchTime}**</p>
      
      <h2>Product ID: {product.id} - {product.title}</h2>
      <p>{product.body}</p>
      <button style={{ padding: '10px', backgroundColor: 'teal', color: 'white', border: 'none' }}>
        Buy Now
      </button>
    </div>
  );
};

// 3. GET STATIC PATHS (Tells Next.js WHICH paths to pre-render)
export const getStaticPaths: GetStaticPaths<IParams> = async () => {
  // SIMULATION: Fetch the first 10 product IDs to build at deployment
  const res = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=10');
  const products: Product[] = await res.json();

  const paths = products.map((product) => ({
    params: { id: product.id.toString() },
  }));

  return {
    paths,
    // fallback: 'blocking' ensures that for IDs *not* pre-rendered, the server
    // will generate the page ON FIRST REQUEST, then cache it for ISR.
    fallback: 'blocking', 
  };
};

// 4. GET STATIC PROPS (Fetches the actual product data for the ID)
export const getStaticProps: GetStaticProps<ProductProps, IParams> = async (context) => {
  const { id } = context.params!; // Get the dynamic ID from the URL
  
  const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`);
  
  if (res.status === 404) {
    return { notFound: true }; // Handles non-existent IDs
  }
  
  const product: Product = await res.json();

  // FIX: Calculate the display time ONCE on the server
  const fetchTime = new Date().toLocaleTimeString();


  return {
    props: {
      product,
      fetchTime,
    },
    // ISR KEY: Revalidate after 60 seconds (1 minute)
    revalidate: 60,
  };
};

export default ProductPage;