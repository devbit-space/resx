"use client";
import React from "react";
import PhoneInput from "react-phone-input-2";

import styles from "./styles.module.scss";

type Props = {
  value: string;
  // eslint-disable-next-line no-unused-vars
  onChange?: (val: string) => void;
  onEnterKeyPress?: Function;
  error?: string;
  disabled?: boolean;
  className?: string;
};

const AppPhoneInput: React.FC<Props> = ({ value, onChange, onEnterKeyPress, error = "", disabled, className = "" }) => {
  return (
    <div className={styles.phoneInput}>
      <PhoneInput
        value={value}
        onChange={onChange}
        onEnterKeyPress={() => {
          if (onEnterKeyPress) onEnterKeyPress();
        }}
        inputClass={className}
        disableDropdown
        disableSearchIcon
        disableCountryCode
        disableInitialCountryGuess
        country={"us"}
        onlyCountries={["us"]}
        placeholder="000-000-0000"
        defaultMask="...-...-...."
        alwaysDefaultMask
        disabled={disabled}
      />
      {error ? <p className="text-danger">{error}</p> : ""}
    </div>
  );
};

export default AppPhoneInput;
