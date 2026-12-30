import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="page narrow empty-state">
      <span className="mono muted">404</span>
      <h1>This page isn’t in the notebook.</h1>
      <p>It might be on the roadmap, or the link is out of date.</p>
      <Link className="btn btn-primary" to="/">Back to overview</Link>
    </div>
  );
}
