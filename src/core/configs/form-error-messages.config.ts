export const ERROR_MESSAGES: Record<string, (args?: unknown) => string> = {
  required: () => 'This field is required',
  email: () => 'Invalid email address',
  minlength: (args?: unknown) => {
    const { requiredLength } = args as { requiredLength: number };
    return `Minimum length is ${requiredLength} characters`;
  },
  isMatch: () => 'Passwords do not match',
};
