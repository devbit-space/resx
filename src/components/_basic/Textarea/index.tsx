import React, { TextareaHTMLAttributes } from "react";
import classNames from "classnames";

import styles from "./styles.module.scss";

type Props = TextareaHTMLAttributes<HTMLTextAreaElement> & {
  className?: string;
  label?: string;
  name?: string;
  placeholder?: string;
  register?: any;
  defaultValue?: string;
  errorMsg?: string;
};

const Textarea: React.FC<Props> = ({
  className = "",
  label = "",
  name,
  placeholder = "",
  register = {},
  defaultValue,
  errorMsg,
  ...props
}) => {
  return (
    <div className={classNames(className, styles.wrapper)}>
      {!!label && <label>{label}</label>}
      <textarea
        placeholder={placeholder}
        className={styles.content}
        name={name}
        defaultValue={defaultValue}
        {...register}
        {...props}
      ></textarea>
      {!!errorMsg && <p className={styles.error}>{errorMsg}</p>}
    </div>
  );
};

export default Textarea;
