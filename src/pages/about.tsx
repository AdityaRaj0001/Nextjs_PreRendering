// pages/about.tsx
// Pure SSG
import { NextPage } from 'next';

const About: NextPage = () => {
  return (
    <div>
      <h1>About Our Company (Pure Static)</h1>
      {/* All content is hardcoded */}
      <p>We are a leading e-commerce provider established in 2025.</p>
      <p>Our mission is to deliver quality products quickly and efficiently.</p>
    </div>
  );
};

// No getStaticProps, getServerSideProps, or getInitialProps needed!
// Next.js automatically detects this as static.

export default About;