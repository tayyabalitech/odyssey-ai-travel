import { FirebaseError } from 'firebase/app';

export const authErrorMap: Record<string, string> = {
  'auth/email-already-in-use': 'This email is already associated with an account. Try signing in instead.',
  'auth/invalid-email': 'The email address is not valid. Please check and try again.',
  'auth/weak-password': 'Your password is too weak. Please use at least 6 characters.',
  'auth/user-disabled': 'This account has been disabled. Please contact support.',
  'auth/user-not-found': 'No account found with this email. Would you like to sign up?',
  'auth/wrong-password': 'Incorrect password. Please try again or reset it.',
  'auth/invalid-credential': 'The email or password you entered is incorrect.',
  'auth/too-many-requests': 'Too many failed attempts. Please try again later or reset your password.',
  'auth/operation-not-allowed': 'This sign-in method is currently disabled.',
  'auth/popup-closed-by-user': '',
  'auth/expired-action-code': 'The link has expired. Please request a new one.',
  'auth/invalid-action-code': 'The link is invalid or has already been used.',
};

export function getFriendlyErrorMessage(error: unknown): string {
  if (error instanceof FirebaseError) {
    return authErrorMap[error.code] || error.message.replace('Firebase: ', '');
  }
  if (error instanceof Error) {
    return error.message;
  }
  return 'An unexpected error occurred. Please try again.';
}
