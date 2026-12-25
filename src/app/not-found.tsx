import Link from "next/link";
export default function NotFound() {
  return (
    <main
      id="main"
      className="frame min-h-screen flex flex-col justify-center gap-8"
    >
      <p className="small">404</p>
      <h1 className="display">Page not found</h1>
      <Link prefetch={false} href="/" className="textlink">
        Return to the portfolio
      </Link>
    </main>
  );
}
