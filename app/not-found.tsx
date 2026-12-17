import Link from "next/link";

export default function NotFound() {
  return (
    <section className="sec cta-band">
      <div className="wrap">
        <p className="big">
          That page has <em>gone cold.</em>
        </p>
        <Link className="btn" href="/">
          Back to the homepage →
        </Link>
      </div>
    </section>
  );
}
