export default function Marquee({
  items,
  duration = 40,
  gap = "1rem",
  reverse = false,
  className = "",
  renderItem = (item) => item,
}) {
  const style = {
    "--marquee-duration": `${duration}s`,
    "--marquee-gap": gap,
    animationDirection: reverse ? "reverse" : undefined,
  };

  return (
    <div className={`marquee ${className}`} aria-hidden>
      {[0, 1].map((copy) => (
        <div
          key={copy}
          className="marquee-track"
          style={{ ...style, animationDirection: reverse ? "reverse" : "normal" }}
        >
          {items.map((item, index) => (
            <div key={`${copy}-${index}`} className="shrink-0">
              {renderItem(item, index)}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
