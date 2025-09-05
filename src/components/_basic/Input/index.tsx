import React, { InputHTMLAttributes, TextareaHTMLAttributes } from "react";
import classNames from "classnames";
import { UseFormRegisterReturn } from "react-hook-form";

import styles from "./styles.module.scss";

type CommonProps = {
  name?: string;
  type?: React.HTMLInputTypeAttribute | "textarea";
  placeholder?: string;
  className?: string;
  label?: string;
  errorMsg?: string;
  register?: UseFormRegisterReturn<any>;
  disabled?: boolean;
  inputStyle?: string;
  icon?: React.ReactNode;
};

type InputProps = CommonProps & InputHTMLAttributes<HTMLInputElement>;
type TextareaProps = CommonProps & TextareaHTMLAttributes<HTMLTextAreaElement>;

const Input: React.FC<InputProps | TextareaProps> = ({
  name = "",
  className = "",
  inputStyle = "",
  label = "",
  errorMsg = "",
  type = "text",
  placeholder,
  register,
  disabled = false,
  icon,
  ...props
}) => {
  const isTextarea = type === "textarea";

  return (
    <div className={classNames(styles.wrapper, className, { [styles.error]: !!errorMsg })}>
      {!!label && (
        <label htmlFor={name} className={styles.label}>
          {label}
        </label>
      )}

      {icon ? (
        <div className={styles.iconInputWrapper}>
          {icon && <span className={styles.icon}>{icon}</span>}
          <input
            id={name}
            type={type}
            className={classNames(styles.input, inputStyle)}
            placeholder={placeholder}
            disabled={disabled}
            {...(register ? register : {})}
            {...(props as InputHTMLAttributes<HTMLInputElement>)}
          />
        </div>
      ) : (
        <div className={styles.inputWrapper}>
          {isTextarea ? (
            <textarea
              id={name}
              className={classNames(styles.input, inputStyle)}
              placeholder={placeholder}
              disabled={disabled}
              {...(register ? register : {})}
              {...(props as TextareaHTMLAttributes<HTMLTextAreaElement>)}
            />
          ) : (
            <input
              id={name}
              type={type}
              className={classNames(styles.input, inputStyle)}
              placeholder={placeholder}
              disabled={disabled}
              {...(register ? register : {})}
              {...(props as InputHTMLAttributes<HTMLInputElement>)}
            />
          )}
        </div>
      )}

      {!!errorMsg && <span className={styles.error}>{errorMsg}</span>}
    </div>
  );
};

export default Input;
