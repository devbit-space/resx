import React, { InputHTMLAttributes } from "react";
import classNames from "classnames";
import { UseFormRegisterReturn } from "react-hook-form";

import styles from "./styles.module.scss";

type Props = InputHTMLAttributes<HTMLElement> & {
  name: string;
  className?: string;
  register?: UseFormRegisterReturn<any>;
  label?: any;
  errorMsg?: string;
};

const CheckBox: React.FC<Props> = ({ className = "", register = {}, label = "", errorMsg = "", ...props }) => {
  return (
    <div>
      <label className={classNames(styles.wrapper, { [styles.error]: !!errorMsg }, className)}>
        <input type="checkbox" className={styles.checkbox} {...props} {...register} />
        {!!label && <p className={styles.label}>{label}</p>}
      </label>
      {!!errorMsg && <span className="text-danger">{errorMsg}</span>}
    </div>
  );
};

export default CheckBox;
