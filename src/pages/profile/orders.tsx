import { GetServerSideProps, NextPage } from 'next';

// 1. Define Types
interface Order {
  id: number;
  title: string;
  completed: boolean;
}

interface OrderHistoryProps {
  orders: Order[];
  fetchTime: string; // Add fetch time to show SSR is happening on every request
}

// 2. THE PAGE COMPONENT
const OrderHistory: NextPage<OrderHistoryProps> = ({ orders, fetchTime }) => {
  return (
    <div>
      <h1>User Order History</h1>
      <p>Rendered via **SSR** at **{fetchTime}**. This ensures fresh data for every user on every request.</p>
      
      <h2>{orders.length} Past Orders Found (User 1)</h2>
      {orders.map((order) => (
        <div key={order.id} style={{ border: '1px solid #ccc', margin: '10px', padding: '10px' }}>
          <h3>Order ID: {order.id} - {order.title}</h3>
          <p>Status: {order.completed ? 'Delivered' : 'Processing'}</p>
        </div>
      ))}
    </div>
  );
};

// 3. THE SSR DATA FETCHING FUNCTION
// Next.js runs this on the server FOR EVERY REQUEST.
export const getServerSideProps: GetServerSideProps<OrderHistoryProps> = async (context) => {
  console.log('--- Running getServerSideProps (Request Time) ---');
  
  // CONCEPT: Accessing Request-Specific Data
  // This is where you would access the user's cookies or token from the request.
  // const userToken = context.req.cookies['auth-token'];
  // if (!userToken) { 
  //   return { redirect: { destination: '/login', permanent: false } };
  // }

  // SIMULATION: Fetching data specific to a user
  const userId = 1;
  const res = await fetch(`https://jsonplaceholder.typicode.com/users/${userId}/todos`);
  const orders: Order[] = await res.json();

  return {
    props: {
      orders,
      fetchTime: new Date().toLocaleTimeString(),
    },
  };
};

export default OrderHistory;