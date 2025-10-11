import React from "react";

type Props = {children: React.ReactNode };
export function SectionTitle({ children }: Props) {
  return (
    <div className="section-title">
      <h2 className="section-title__text">{children}</h2>
    </div>
  );
}
