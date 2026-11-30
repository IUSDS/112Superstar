import "./IntroLine.css";

/** Thin row of key facts under the hero. The last item hides on phones. */
export default function IntroLine({ items }) {
  return (
    <div className="intro-line">
      {items.map((item, index) => (
        <span key={index}>{item}</span>
      ))}
    </div>
  );
}
