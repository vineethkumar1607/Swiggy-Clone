import { useRouteError, isRouteErrorResponse, useNavigate } from 'react-router-dom';
import "../assets/css/ErrorBoundary.css";

export default function ErrorBoundary() {
  const error = useRouteError();
  const navigate = useNavigate();

  // Safely log errors (guard against null/undefined)
  console.error('Error Boundary Caught:', {
    message: error?.message,
    status: error?.status,
    stack: error?.stack,
    data: error?.data
  });

  // Handle 404 errors
  if (isRouteErrorResponse(error) && error.status === 404) {
    return (
      <div className="error-page">
        <h1>404 - Not Found</h1>
        <p>The page you requested doesn't exist.</p>
        <div className="error-actions">
          <button onClick={() => navigate('/')}>Go Home</button>
          <button onClick={() => navigate(-1)}>Go Back</button>
        </div>
      </div>
    );
  }

  // Handle development errors
  if (process.env.NODE_ENV === 'development') {
    return (
      <div className="error-page">
        <h1>Development Error</h1>
        <p>{error?.message || 'Unknown error occurred.'}</p>
        <pre className="error-stack">{error?.stack || 'No stack trace available.'}</pre>
        <div className="error-actions">
          <button onClick={() => navigate('/')}>Go Home</button>
          <button onClick={() => window.location.reload()}>Refresh</button>
        </div>
      </div>
    );
  }

  // Production fallback
  return (
    <div className="error-page">
      <h1>Something Went Wrong</h1>
      <p>We're working to fix this issue.</p>
      <div className="error-actions">
        <button onClick={() => navigate('/')}>Go Home</button>
        <button onClick={() => window.location.reload()}>Try Again</button>
        <button onClick={() => navigate(-1)}>Go Back</button>
      </div>
    </div>
  );
}
