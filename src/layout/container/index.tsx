import React, { ReactNode } from "react";
import classNames from "classnames";

import styles from "./style.module.scss";

type Props = {
  children: ReactNode;
  className?: string;
};

const AppContainer: React.FC<Props> = ({ children, className = "" }) => {
  return <div className={classNames(styles.wrapper, className)}>{children}</div>;
};

export default AppContainer;
