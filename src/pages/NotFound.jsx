import Container from '../components/layout/Container';
import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <Container className="py-24 text-center">
      <h1 className="text-6xl font-bold text-gray-900 mb-4">404</h1>
      <p className="text-xl text-gray-600 mb-8">Oops! The page you're looking for doesn't exist.</p>
      <Link to="/" className="text-blue-600 font-medium hover:underline">
        &larr; Return to Home
      </Link>
    </Container>
  );
};

export default NotFound;