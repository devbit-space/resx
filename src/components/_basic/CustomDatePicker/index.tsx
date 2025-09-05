"use client";

import React from "react";
import classNames from "classnames";
import { Popover, PopoverButton, PopoverPanel, Transition } from "@headlessui/react";
import { format } from "date-fns";
import { Calendar } from "react-date-range";
import { FieldError } from "react-hook-form";

import Input from "../Input";

import styles from "./styles.module.scss";
import Icon from "../Icon";

type CustomDatePickerProps = {
  popDirection?: "up" | "down";
  className?: string;
  inputStyle?: string;
  name: string;
  label?: string;
  value?: Date | undefined | null;
  error?: FieldError | any;
  minDate?: Date;
  maxDate?: Date;
  isDeletable?: boolean;
  // eslint-disable-next-line no-unused-vars
  onChange: (data?: Date | null) => void;
};

const CustomDatePicker: React.FC<CustomDatePickerProps> = ({
  popDirection = "down",
  name,
  label,
  className,
  inputStyle = "",
  value,
  error,
  onChange,
  minDate,
  maxDate,
  isDeletable = false,
}) => {
  return (
    <Popover className={classNames(styles.wrapper, className)}>
      <PopoverButton as="div" className={styles.button}>
        <Input
          type="text"
          name={name}
          label={label}
          value={value ? format(value, "MM-dd-yyyy") : "Select date"}
          onChange={() => {}}
          prefix="Calendar"
          className="w-full"
          inputStyle={inputStyle}
          errorMsg={error}
        />
        {value && isDeletable ? (
          <button
            type="button"
            onClick={(e) => {
              onChange(null);
              e.preventDefault();
              e.stopPropagation();
            }}
          >
            <Icon name="Close" className="w-20 h-20" />
          </button>
        ) : (
          false
        )}
      </PopoverButton>
      <Transition
        enter="transition duration-100 ease-out"
        enterFrom="transform scale-95 opacity-0"
        enterTo="transform scale-100 opacity-100"
        leave="transition duration-75 ease-out"
        leaveFrom="transform scale-100 opacity-100"
        leaveTo="transform scale-95 opacity-0"
      >
        <PopoverPanel
          className={classNames(styles.panel, {
            [styles.up]: popDirection === "up",
            [styles.down]: popDirection === "down",
          })}
        >
          {({ close }) => (
            <Calendar
              onChange={(val) => {
                onChange(val);
                close();
              }}
              onShownDateChange={(e) => {
                onChange(e);
              }}
              showDateDisplay={false}
              showMonthArrow={true}
              direction={"horizontal"}
              preventSnapRefocus={true}
              color="#141414"
              date={value ?? undefined}
              minDate={minDate}
              maxDate={maxDate}
            />
          )}
        </PopoverPanel>
      </Transition>
    </Popover>
  );
};

export default CustomDatePicker;
