import * as React from "react";

type CardProps = React.PropsWithChildren<{
  title: string;
  eyebrow?: string;
}>;

export function Card({ title, eyebrow, children }: CardProps) {
  return (
    <section
      style={{
        border: "1px solid rgba(15, 23, 42, 0.08)",
        borderRadius: "24px",
        padding: "1.25rem",
        background: "rgba(255, 255, 255, 0.9)",
        boxShadow: "0 16px 40px rgba(15, 23, 42, 0.06)"
      }}
    >
      {eyebrow ? (
        <p style={{ margin: 0, fontSize: "0.75rem", letterSpacing: "0.08em", textTransform: "uppercase", color: "#64748b" }}>
          {eyebrow}
        </p>
      ) : null}
      <h2 style={{ margin: "0.35rem 0 0.75rem", fontSize: "1.15rem", color: "#0f172a" }}>{title}</h2>
      <div>{children}</div>
    </section>
  );
}

