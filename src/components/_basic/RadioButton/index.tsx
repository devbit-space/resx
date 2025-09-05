import classNames from "classnames";
import React, { InputHTMLAttributes } from "react";

import styles from "./styles.module.scss";

type Props = InputHTMLAttributes<HTMLInputElement> & {
  label?: string;
  className?: string;
  register?: any;
  name?: string;
  modal?: boolean;
};

const RadioButton: React.FC<Props> = ({ label, className, name, register, modal = true, ...props }) => {
  return (
    <div className={className}>
      <input
        className={classNames(styles.option, { [styles.add]: modal })}
        id={`${name ?? register?.name}-${label}`}
        name={name}
        type="radio"
        {...props}
        {...register}
      />
      <label className="flex items-center cursor-pointer" htmlFor={`${name ?? register?.name}-${label}`}>
        <span className={styles.optionButton}>
          <span className={styles.active} />
        </span>
        <p className={styles.label}>{label}</p>
      </label>
    </div>
  );
};

export default RadioButton;
