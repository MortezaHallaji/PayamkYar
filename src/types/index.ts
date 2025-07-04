export interface PhoneNumbers {
  sender: string;
  receiver: string;
}

export interface ValidationResult {
  isValid: boolean;
  message?: string;
}

export interface AppTheme {
  colors: {
    primary: string;
    secondary: string;
    background: string;
    surface: string;
    text: string;
    error: string;
    success: string;
  };
  fonts: {
    regular: string;
    medium: string;
    bold: string;
  };
}
