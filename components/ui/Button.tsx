import Link from "next/link";

type ButtonProps = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary";
};

export function Button({ href, children, variant = "primary" }: ButtonProps) {
  const classes =
    variant === "primary"
      ? "lynx-button-primary border-accent bg-accent shadow-[0_14px_36px_rgba(40,95,222,0.22)] hover:bg-transparent"
      : "border-border bg-surface/70 text-foreground hover:border-accent hover:text-accent";

  return (
    <Link
      className={`inline-flex min-h-11 items-center justify-center rounded-full border px-5 py-2 text-sm font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent ${classes}`}
      href={href}
    >
      {children}
    </Link>
  );
}
