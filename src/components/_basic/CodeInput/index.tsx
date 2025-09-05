import React from "react";
import classNames from "classnames";
import AuthCode from "react-auth-code-input";

import styles from "./styles.module.scss";

type authCodeProps = {
  error?: string;
  // eslint-disable-next-line no-unused-vars
  onChange: (code: string) => void;
};

const CodeInput: React.FC<authCodeProps> = ({ onChange, error }) => {
  return (
    <div>
      <AuthCode
        containerClassName={styles.wrapper}
        allowedCharacters="numeric"
        onChange={onChange}
        placeholder="_"
        inputClassName={classNames(styles.input, { [styles.error]: error, [styles.normal]: !error })}
      />
      {error && <p className="text-danger absolute">{error}</p>}
    </div>
  );
};

export default CodeInput;
