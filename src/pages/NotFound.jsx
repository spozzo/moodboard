import { Link } from "react-router-dom";

function NotFound() {
  return (
    <main>
      <h1>404 - Page not found</h1>
      <p>Sorry, we couldn't find that page.</p>
      <Link to="/">Go back home</Link>
    </main>
  );
}

export default NotFound;
