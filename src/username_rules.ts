const PROVISIONAL_USERNAME_PATTERN = /^user_[0-9a-f]{16,19}$/;
const USERNAME_PATTERN = /^[a-zA-Z0-9_]{3,30}$/;

export const isProvisionalUsername = (username?: string | null) =>
  !username || PROVISIONAL_USERNAME_PATTERN.test(username);

export const isValidUsername = (username: string) => USERNAME_PATTERN.test(username);
