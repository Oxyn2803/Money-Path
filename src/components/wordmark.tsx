/**
 * Wordmark oficial de Money Path.
 *
 * Troca automática conforme o tema (sem filtros CSS):
 * - Dark Mode (`[data-theme="dark"]`): logo clara (`/images/money-path-logo.png`).
 * - Light Mode (`[data-theme="light"]`): logo escura (`/images/money-path-logo-dark.png`).
 */
export function Wordmark({
  className = "",
  size = "default",
  variant = "auto",
}: {
  className?: string;
  size?: "default" | "sm" | "md" | "lg";
  variant?: "auto" | "dark" | "light";
}) {
  const heightClass =
    size === "sm"
      ? "h-5"
      : size === "lg"
        ? "h-9"
        : "h-7";

  const darkLogo = (
    <img
      src="/images/money-path-logo.png"
      alt="Money Path"
      width={342}
      height={64}
      className={`${heightClass} w-auto object-contain`}
      draggable={false}
    />
  );

  const lightLogo = (
    <img
      src="/images/money-path-logo-dark.png"
      alt="Money Path"
      width={780}
      height={128}
      className={`${heightClass} w-auto object-contain`}
      draggable={false}
    />
  );

  if (variant === "dark") {
    return <span className={`inline-flex items-center select-none ${className}`}>{darkLogo}</span>;
  }

  if (variant === "light") {
    return <span className={`inline-flex items-center select-none ${className}`}>{lightLogo}</span>;
  }

  return (
    <span className={`inline-flex items-center select-none ${className}`}>
      <span className="mp-logo-for-dark items-center">{darkLogo}</span>
      <span className="mp-logo-for-light items-center">{lightLogo}</span>
    </span>
  );
}
