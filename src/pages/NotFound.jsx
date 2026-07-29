import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-ink text-ivory px-6 text-center">
      <p className="font-mono text-teal text-sm mb-4">404</p>
      <h1 className="font-display text-3xl md:text-4xl font-semibold mb-4">
        This page doesn't exist.
      </h1>
      <p className="text-muted mb-8 max-w-md">
        The page you're looking for may have been moved or removed. Let's get you back on track.
      </p>
      <Link
        to="/"
        className="bg-gold text-ink px-6 py-3 rounded-md font-medium hover:opacity-90 transition"
      >
        Back to Home
      </Link>
    </div>
  );
};

export default NotFound;