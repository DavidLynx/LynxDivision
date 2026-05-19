import Link from "next/link";

type ButtonProps = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary";
};

export function Button({ href, children, variant = "primary" }: ButtonProps) {
  const classes =
    variant === "primary"
      ? "border-[#a78bfa] bg-[#a78bfa] text-black shadow-lg shadow-[#a78bfa]/20 hover:bg-transparent hover:text-[#c4b5fd]"
      : "border-border text-foreground hover:border-accent hover:text-accent";

  return (
    <Link
      className={`inline-flex min-h-11 items-center justify-center rounded-full border px-5 py-2 text-sm font-semibold transition ${classes}`}
      href={href}
    >
      {children}
    </Link>
  );
}
