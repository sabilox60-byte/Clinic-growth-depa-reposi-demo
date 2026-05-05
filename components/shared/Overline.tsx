export default function Overline({ children }: { children: React.ReactNode }) {
  return (
    <div className="kicker-row">
      <span className="eyebrow-rule" />
      <span>{children}</span>
    </div>
  );
}
