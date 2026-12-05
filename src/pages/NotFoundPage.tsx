import { Link } from 'react-router-dom';
import { ROUTES } from '@/config/routes';

export default function NotFoundPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-3 p-6 text-center">
      <h1 className="font-display text-5xl font-bold uppercase text-brass">Off the map</h1>
      <p className="text-paper-dim">That page does not exist.</p>
      <Link className="text-brass underline" to={ROUTES.landing}>Return to base</Link>
    </div>
  );
}
