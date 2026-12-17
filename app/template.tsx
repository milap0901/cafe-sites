// A template re-mounts on every navigation, so these two coloured sheets wipe upward on each page change.
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <>
      <div className="curtain c1" aria-hidden="true" />
      <div className="curtain c2" aria-hidden="true" />
      {children}
    </>
  );
}
