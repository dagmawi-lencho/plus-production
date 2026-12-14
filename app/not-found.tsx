import Link from "next/link";

export default function NotFound() {
  return (
    <div className="page wrap not-found">
      <p className="kicker">404</p>
      <h1>
        Page not
        <br />
        found.
      </h1>
      <p className="lede">That address is not part of the site.</p>
      <Link href="/" className="btn btn-primary">
        Back home
      </Link>
    </div>
  );
}
