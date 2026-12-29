import { ReactNode } from "react";

export default function PageHead({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="s-page-head">
      <div className="s-wrap">
        <h1>{title}</h1>
        {children && <p className="s-lead">{children}</p>}
      </div>
    </div>
  );
}
