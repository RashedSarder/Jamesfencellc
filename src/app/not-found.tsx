import Link from "next/link";

export default function NotFound() {
  return (
    <section className="section">
      <div className="container-x">
        <h1 className="font-display text-5xl font-bold uppercase">Page not found</h1>
        <p className="mt-4 text-lg">That address does not exist on this site.</p>
        <Link href="/" className="btn btn-primary mt-8">
          Back to the home page
        </Link>
      </div>
    </section>
  );
}
