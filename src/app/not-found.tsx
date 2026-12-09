import Link from "next/link";

export default function NotFound() {
  return (
    <div className="empty card">
      <h1>Page introuvable</h1>
      <p>La page demandée n&apos;existe pas.</p>
      <Link href="/" className="btn btn-primary">Retour au catalogue</Link>
    </div>
  );
}
