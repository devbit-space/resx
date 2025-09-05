import React from "react";
import classNames from "classnames";
import { Label, Listbox, ListboxButton, ListboxOption, ListboxOptions } from "@headlessui/react";
import { FieldError } from "react-hook-form";

import Icon from "../Icon";

import styles from "./styles.module.scss";
import { IOption } from "@/lib/types";

type SelectProps = {
  label?: string;
  list: IOption[];
  className?: string;
  selectStyle?: string;
  placeholder?: string;
  // eslint-disable-next-line no-unused-vars
  onChange?: (...event: any[]) => void;
  value?: any;
  error?: FieldError | any;
};

const Select: React.FC<SelectProps> = ({
  label = "",
  className,
  selectStyle = "",
  placeholder = "Not Selected",
  onChange = () => {},
  value,
  list,
  error,
}) => {
  const selectedValue = list.find((item) => item.value === value);

  return (
    <div className={classNames(styles.wrapper, className)}>
      <Listbox
        value={value}
        onChange={(val) => {
          onChange(val.value);
        }}
      >
        <Label className={styles.label}>{label}</Label>
        <ListboxButton className={classNames(styles.buttonWrapper, selectStyle, { [styles.error]: error })}>
          <span
            className={classNames(styles.textWrapper, {
              [styles.placeholder]: !selectedValue?.label,
            })}
          >
            {selectedValue?.label ? selectedValue?.label : placeholder}
          </span>
          <span className={styles.iconWrapper}>
            <Icon name="ChevronRight" className={styles.icon} />
          </span>
        </ListboxButton>

        <ListboxOptions className={styles.menuWrapper}>
          {list.map((item, index) => (
            <ListboxOption
              key={index}
              className={({ active, selected }) => {
                return classNames(styles.optionWrapper, { [styles.active]: active }, { [styles.select]: selected });
              }}
              value={item}
            >
              <p>{item.label}</p>
            </ListboxOption>
          ))}
        </ListboxOptions>
        {error ? (
          <div className="flex-1">
            <p className={styles.error}>{error.message}</p>
          </div>
        ) : null}
      </Listbox>
    </div>
  );
};

export default Select;
