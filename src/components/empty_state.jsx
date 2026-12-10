import {
  EMPTY_BODY,
  EMPTY_ICON,
  EMPTY_STATE,
  EMPTY_TITLE,
} from "../styles/empty_state_styles";

export const EmptyState = ({ icon, title, body, action }) => (
  <div className={EMPTY_STATE}>
    <span className={EMPTY_ICON}>{icon}</span>
    <h2 className={EMPTY_TITLE}>{title}</h2>
    <p className={EMPTY_BODY}>{body}</p>
    {action}
  </div>
);
