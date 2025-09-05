import * as yup from "yup";

export const phoneRegExp =
  /^((\+[1-9]{1,4}[ \-]*)|(\([0-9]{2,3}\)[ \-]*)|([0-9]{2,4})[ \-]*)*?[0-9]{3,4}?[ \-]*[0-9]{3,4}?$/;

export const emailRegExp =
  /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;

export const yupObject = (object?: yup.ObjectShape) => yup.object(object);

export const yupString = yup.string().nullable();
export const yupBoolean = yup.boolean().nullable();
export const yupNumber = yup
  .number()
  .nullable()
  .transform((value) => (isNaN(value) ? undefined : value));
export const yupMixed = yup.mixed().nullable();
export const yupDate = yup.date().nullable();
export const yupArray = (type: any) => yup.array().of(type);

export const requiredEmailString = yupString.required("Show down. Don’t forget your email address.");
export const requiredPasswordString = yupString.required("Whoops. A password is a required field.");
export const requiredConfirmPasswordString = yupString.required(
  "Whoops. The same password is a required field here too.",
);
export const requiredString = (msg?: string) => yupString.required(msg);
export const requiredBoolean = yupBoolean.required();
export const requiredNumber = (msg?: string) => yupNumber.required(msg);
export const requiredMixed = yupMixed.required();
export const requiredDate = yupDate.required();
export const requiredObject = (object?: yup.ObjectShape) =>
  yupObject(object)
    .required()
    .transform((value) => (JSON.stringify(value) === "{}" ? undefined : value));
export const requiredArray = (type: any, msg?: string) =>
  yupArray(type)
    .min(1, msg)
    .required(msg)
    .transform((value) => (!value ? [] : value));
