import { ValidationResult } from '../types';

export const validatePhoneNumber = (phoneNumber: string): ValidationResult => {
  if (!phoneNumber || phoneNumber.trim().length === 0) {
    return {
      isValid: false,
      message: 'شماره تلفن نمی‌تواند خالی باشد',
    };
  }

  const phoneRegex = /^09[0-9]{9}$/;
  const isValid = phoneRegex.test(phoneNumber);

  return {
    isValid,
    message: isValid
      ? undefined
      : 'فرمت شماره تلفن صحیح نیست (مثال: 09123456789)',
  };
};

export const formatPhoneNumber = (phoneNumber: string): string => {
  // Remove all non-numeric characters
  const cleaned = phoneNumber.replace(/\D/g, '');

  // Limit to 11 characters
  return cleaned.slice(0, 11);
};
