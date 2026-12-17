import Link from "next/link";

// Spinning "open for new cafés" badge that links to the contact page.
export default function Badge() {
  return (
    <div className="badge">
      <svg viewBox="0 0 200 200" aria-hidden="true">
        <defs>
          <path id="badge-ring" d="M100,100 m-72,0 a72,72 0 1,1 144,0 a72,72 0 1,1 -144,0" />
        </defs>
        <circle cx="100" cy="100" r="98" fill="#d4ff3a" />
        <text fontSize="19" fontWeight="800" fill="#0f0b09" fontFamily="system-ui">
          <textPath href="#badge-ring" textLength="445" lengthAdjust="spacing">
            OPEN FOR NEW CAFÉS ✦ OPEN FOR NEW CAFÉS ✦
          </textPath>
        </text>
      </svg>
      <Link href="/contact" aria-label="Start a project" data-cursor="Hi!">
        ↗
      </Link>
    </div>
  );
}
