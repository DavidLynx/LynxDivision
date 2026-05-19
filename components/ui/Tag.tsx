type TagProps = {
  children: React.ReactNode;
};

export function Tag({ children }: TagProps) {
  return (
    <span className="inline-flex rounded-full border border-border px-3 py-1 text-xs text-muted-strong">
      {children}
    </span>
  );
}
