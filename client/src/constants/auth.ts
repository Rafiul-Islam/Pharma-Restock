export const AUTH_PROVIDERS = {
  CREDENTIALS: {
    TYPE: "credentials",
    ID: "credentials",
    NAME: "Credentials",
  },
};

export const AUTH_ROUTES = {
  SIGN_IN: "/signin",
  SIGN_UP: "/signup",
  ERROR: "/error",
  FORGOT_PASSWORD: "/forgot-password",
  RESET_PASSWORD: {
    ROOT: "/reset-password",
  },
};

export const AUTH_API_ENDPOINTS = {
  SIGN_IN: {
    CREDENTIALS: "/auth/login",
    EMAIL_VERIFICATION_TOKEN: "/auth/login-with-email-verification-token",
  },
  SIGN_UP: "/auth/registration",
  REFRESH: "/auth/refresh",
  FORGOT_PASSWORD: "/auth/forgot-password",
  RESET_PASSWORD: "/auth/reset-password",
  CHANGE_PASSWORD: "/users/change-password",
  UPDATE_PROFILE_INFO: "/users/update-user",
};

export const AUTH_MESSAGES = {
  GENERIC: "Something went wrong",
  SIGN_UP: {
    SUCCESS: "A verification email has been sent to your email address.",
    FAILURE: "Failed to sign up.",
  },
  SIGN_IN: {
    SUCCESS: "You have successfully signed in.",
    FAILURE: "Unverified user or Invalid credentials. Please try again.",
    ERROR: "An error occurred while signing in.",
  },
  SIGN_OUT: {
    SUCCESS: "You have successfully signed out.",
    FAILURE: "Failed to sign out.",
    ERROR: "An error occurred while signing out.",
  },
  SEND_EMAIL: {
    SUCCESS: "Email sent successfully",
    FAILURE: "Failed to send email",
    ERROR: "An error occurred while sending email.",
  },
  FORGOT_PASSWORD: {
    SUCCESS:
        "If an account exists with this email, you will receive password reset instructions",
    FAILURE: "Failed to send reset password email.",
    ERROR: "An error occurred while sending reset password email.",
  },
  RESET_PASSWORD: {
    SUCCESS: "You have successfully reset your password.",
    FAILURE: "Failed to reset password",
    ERROR: "An error occurred while resetting password.",
    INVALID_TOKEN: "Invalid token",
    EXPIRED_TOKEN: "Token expired",
    PASSWORD_MISMATCH: "Passwords do not match",
  },
  CHANGE_PASSWORD: {
    SUCCESS: "You have successfully changed your password.",
    FAILURE: "Failed to change password.",
    ERROR: "An error occurred while changing password.",
  },
  CONTACT_US: {
    SUCCESS: "Your message has been sent successfully.",
    FAILURE: "Failed to send message.",
    ERROR: "An error occurred while sending message.",
  },
  NEWSLETTER_SUBSCRIBE: {
    SUCCESS: "A verification email has been sent to your email address.",
    FAILURE: "Failed to subscribe to newsletter.",
  },
  DELIVERY_INFORMATION_ADD_MESSAGE: {
    SUCCESS: "Delivery information saved successfully",
    FAILURE: "Failed to save delivery information.",
  },
};

export const AUTH_FIELD_VALIDATION_MESSAGE = {
  NAME: {
    REQUIRED: "Name is required",
    MIN: "Name must be at least 5 characters",
    MAX: "Name must be at most 30 characters",
  },

  EMAIL: {
    MAX: "Email must be at most 50 characters",
    INVALID: "Invalid email address",
    FORMAT: "Invalid email format",
  },

  PHONE: {
    MAX: "Phone number must be at most 15 characters",
    REQUIRED: "Phone number is required",
  },

  MESSAGE: {
    REQUIRED: "Message is required",
    MIN: "Message must be at least 10 characters",
    MAX: "Message must be at most 1000 characters",
  },

  PASSWORD: {
    MIN_LENGTH: "Password must be at least 6 characters",
    MAX_LENGTH: "Password must be at most 20 characters",
    UPPERCASE: "Password must contain at least one uppercase letter",
    LOWERCASE: "Password must contain at least one lowercase letter",
    NUMBER: "Password must contain at least one number",
    SPECIAL_CHAR: "Password must contain at least one special character",
    MISMATCH: "New password and confirm password do not match",
  },
};

export const PROFILE_UPDATE_VALIDATION_MESSAGE = {
  FULLNAME: {
    REQUIRED: "Receiver name is required",
    MIN: "Receiver name must be at least 2 characters",
    MAX: "Receiver name must be at most 50 characters",
  },
};