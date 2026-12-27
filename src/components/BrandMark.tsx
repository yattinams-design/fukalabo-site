export function BrandMark({
  variant,
  className,
}: {
  variant: "light" | "dark";
  className?: string;
}) {
  return (
    <img
      className={className ?? "brand-mark-img"}
      src={`./brand/logo-mark-${variant}.svg`}
      alt=""
      width={48}
      height={58}
      decoding="async"
    />
  );
}
