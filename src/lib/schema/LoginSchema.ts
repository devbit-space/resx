import { emailRegExp, phoneRegExp, requiredObject, requiredString } from "../functions/yup";

export const LoginSchema = requiredObject({
  email: requiredString("Email is a required field").matches(emailRegExp, "Please enter a valid email address"),
});

export const OTPSchema = requiredObject({
  otp: requiredString("OTP is a required field").length(6, "OTP must be exactly 6 characters"),
});

export const deleteWithPhoneSchema = requiredObject({
  email: requiredString("Email is a required field").matches(phoneRegExp, "Please enter a valid email address"),
});
