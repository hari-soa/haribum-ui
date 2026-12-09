export const EmptyState = ({ icon, title, body, action }) => (
  <div className="empty_state">
    <span className="empty_icon">{icon}</span>
    <h2>{title}</h2>
    <p>{body}</p>
    {action}
  </div>
);
