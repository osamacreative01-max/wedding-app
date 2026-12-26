import Frame from "@/components/Frame";

export default function NotFound() {
  return (
    <Frame>
      <section className="lost wrap">
        <h1>This page does not exist</h1>
        <p>The link may be old or mistyped.</p>
        <a className="btn" href="/">See the wedding invites</a>
      </section>
    </Frame>
  );
}
