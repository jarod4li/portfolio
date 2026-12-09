import type { Text } from "../content";

/** Renders site text. Placeholder (draft) text gets a dashed outline in dev builds only. */
export function T({ children }: { children: Text }) {
  if (typeof children === "string") return <>{children}</>;
  if (!import.meta.env.DEV) return <>{children.text}</>;
  return (
    <span className="draft" title="Placeholder: edit in src/content.ts">
      {children.text}
    </span>
  );
}

export const plain = (t: Text) => (typeof t === "string" ? t : t.text);
