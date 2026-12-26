type Props = {
  title: React.ReactNode;
  /** The light italic line under the bold one */
  accent: React.ReactNode;
  as?: "h1" | "h2" | "h3";
  size?: "hero" | "large" | "medium" | "small";
};

// The pairing the whole site is built on: one bold line, one classic line.
export default function Heading({ title, accent, as: Tag = "h2", size = "large" }: Props) {
  return (
    <Tag className={`heading heading-${size}`}>
      <span className="heading-title">{title}</span>{" "}
      <span className="heading-accent">{accent}</span>
    </Tag>
  );
}
