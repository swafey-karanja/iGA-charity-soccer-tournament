/** The round "iGA" badge with the tournament name beside it. Styles: `.mark` in globals.css. */
export default function Mark({ as = "a", light = false }: { as?: "a" | "div"; light?: boolean }) {
  const className = light ? "mark mark-light mb-3" : "mark";
  const content = (
    <>
      <i>iGA</i>Charity Soccer Tournament 2027
    </>
  );
  return as === "a" ? (
    <a className={className} href="#top">
      {content}
    </a>
  ) : (
    <div className={className}>{content}</div>
  );
}
