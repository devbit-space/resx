import { Fragment, useState } from "react";
import {
  Combobox,
  ComboboxButton,
  ComboboxInput,
  ComboboxOption,
  ComboboxOptions,
  Label,
  Transition,
} from "@headlessui/react";
import classNames from "classnames";
import { FieldError } from "react-hook-form";

import Icon, { IconType } from "../Icon";

import styles from "./styles.module.scss";

type MultiSelectProps = {
  popDirection?: "up" | "down";
  label?: string;
  list: { label: string; value: string }[];
  error?: FieldError | any;
  value?: string[];
  onChange: (...e: any) => void;
  placeholder: string;
  icon?: IconType;
  disabled?: boolean;
};

const MultiSelect: React.FC<MultiSelectProps> = ({
  list,
  label,
  error,
  popDirection = "down",
  placeholder,
  value = [],
  onChange = () => {},
  icon,
  disabled = false,
}) => {
  const [query, setQuery] = useState("");

  return (
    <>
      <Combobox as="div" className={styles.wrapper} multiple disabled={disabled}>
        <Label className={styles.label}>{label}</Label>
        <ComboboxButton className={styles.comboBoxButton} disabled={disabled}>
          <div className={classNames(styles.inputWrapper, { [styles.error]: error })}>
            {!!icon && <Icon name={icon} className={styles.prefixIcon} />}
            <ComboboxInput
              displayValue={(item: any) => item?.name ?? ""}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={placeholder}
              className={styles.input}
            />
            <div className={styles.IconWrapper}>
              {!disabled && <Icon name="ChevronRight" className={styles.icon} />}
            </div>
          </div>
        </ComboboxButton>
        <Transition
          as={Fragment}
          leave="transition ease-in duration-100"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
          afterLeave={() => setQuery("")}
        >
          <ComboboxOptions
            className={classNames(styles.menuWrapper, {
              [styles.up]: popDirection === "up",
              [styles.down]: popDirection === "down",
            })}
          >
            {list.map((item: { label: string; value: string }, index: number) => (
              <ComboboxOption
                key={index}
                className={({ active }) =>
                  classNames(styles.optionWrapper, {
                    [styles.active]: active,
                    hidden: !item.label
                      .toLowerCase()
                      .replace(/\s+/g, "")
                      .includes(query.toLowerCase().replace(/\s+/g, "")),
                  })
                }
                onClick={() => {
                  if (!value.includes(item.value)) {
                    onChange([...value, item.value].sort());
                  } else {
                    onChange(value.filter((row: any) => row !== item.value));
                  }
                }}
                value={item}
              >
                <div className={styles.rowItem}>
                  <div className={styles.iconContent}>
                    {value?.includes(item.value) ? <Icon name="Check" className={styles.checkIcon} /> : <></>}
                  </div>
                  <p>{item.label}</p>
                </div>
              </ComboboxOption>
            ))}
          </ComboboxOptions>
        </Transition>
        {value?.length > 0 && (
          <div className={styles.selectedItemWrapper}>
            {value
              .map((selectedItem: string) => list.find((item: any) => item.value === selectedItem))
              .map((row) => (
                <div key={row?.value} className={styles.selectedItem}>
                  <p className={styles.selectedText}>{row?.label}</p>
                  <button
                    type="button"
                    className={styles.icon}
                    onClick={() => {
                      onChange(value.filter((item: any) => item !== row?.value));
                    }}
                  >
                    <Icon name="Close" className="w-17 h-17" />
                  </button>
                </div>
              ))}
            <div
              className={styles.clearItem}
              role="button"
              onClick={() => {
                onChange([]);
              }}
            >
              <p className={styles.selectedText}>{"Clear All"}</p>
            </div>
          </div>
        )}
        {error ? (
          <div className="flex-1">
            <p className={styles.error}>{error.message}</p>
          </div>
        ) : null}
      </Combobox>
    </>
  );
};

export default MultiSelect;
