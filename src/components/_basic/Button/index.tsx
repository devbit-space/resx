"use client";
import React, { ReactNode } from "react";
import classNames from "classnames";

import styles from "./styles.module.scss";
import { ScaleLoader } from "react-spinners";
import Icon, { IconType } from "../Icon";

type props = {
  type?: "button" | "submit";
  className?: string;
  name?: string;
  children: ReactNode;
  onClick?: React.MouseEventHandler<HTMLButtonElement> | undefined;
  isPending?: boolean;
  disabled?: boolean;
  color?: "secondary" | "primary";
  icon?: IconType;
  iconStyle?: string;
  deactivated?: boolean;
};

const Button: React.FC<props> = ({
  type = "button",
  className = "",
  children,
  onClick = () => {},
  disabled = false,
  isPending = false,
  color = "primary",
  iconStyle = "",
  icon,
  deactivated = false,
}) => {
  return (
    <button
      className={classNames(
        styles.wrapper,
        { [styles.user]: color === "primary" },
        { [styles.deactivated]: deactivated },
        className,
      )}
      type={type}
      onClick={onClick}
      disabled={disabled || isPending}
    >
      {isPending ? <ScaleLoader color="white" height={20} width={3} /> : children}
      {icon && <Icon name={icon} className={classNames(styles.icon, iconStyle)} />}
    </button>
  );
};

export default Button;
