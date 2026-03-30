"use client";

interface MarqueeProps {
  items: string[];
  separator?: string;
  className?: string;
}

export default function Marquee({
  items,
  separator = " — ",
  className = "",
}: MarqueeProps) {
  const content = items.join(separator) + separator;

  return (
    <div className={`overflow-hidden whitespace-nowrap ${className}`}>
      <div className="animate-marquee inline-block">
        <span className="inline-block">{content}</span>
        <span className="inline-block">{content}</span>
      </div>
    </div>
  );
}
