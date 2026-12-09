import type { ReactNode } from "react";

type EmptyStateProps = {
  icon: ReactNode;
  title: string;
  body: string;
  action?: ReactNode;
};

export const EmptyState = ({ icon, title, body, action }: EmptyStateProps) => (
  <div className="empty_state">
    <span className="empty_icon">{icon}</span>
    <h2>{title}</h2>
    <p>{body}</p>
    {action}
  </div>
);
