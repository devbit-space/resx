"use client";

import React, { Fragment, useEffect, useRef, useState } from "react";
import classNames from "classnames";
import {
  Combobox,
  ComboboxButton,
  ComboboxInput,
  ComboboxOption,
  ComboboxOptions,
  Transition,
} from "@headlessui/react";
import { FieldError } from "react-hook-form";

import Icon, { IconType } from "../Icon";

import styles from "./styles.module.scss";
import { IOption } from "@/lib/types";

type Props = {
  label?: string;
  list: IOption[];
  placeholder?: string;
  className?: string;
  // eslint-disable-next-line no-unused-vars
  onChange?: (e: any) => void;
  value?: any;
  error?: FieldError | undefined;
  icon?: IconType;
  disabled?: boolean;
};

const AddableSearchSelector: React.FC<Props> = ({
  label = "",
  list,
  placeholder,
  className,
  onChange = () => {},
  value,
  error,
  icon,
  disabled = false,
}) => {
  const [query, setQuery] = useState("");

  const filtering =
    query === ""
      ? list
      : list.filter((item) =>
          item.label?.toString().toLowerCase().replace(/\s+/g, "").includes(query.toLowerCase().replace(/\s+/g, "")),
        );

  return (
    <div className={classNames(styles.wrapper, className)}>
      <Combobox
        value={value}
        onChange={(val) => {
          onChange(val?.value);
        }}
      >
        {label && <label className={classNames(styles.label, { [styles.errorLabel]: !!error })}>{label}</label>}
        <div className={styles.comboBoxContent}>
          <div className={classNames(styles.inputWrapper, { [styles.errorInput]: !!error })}>
            {!!icon && <Icon name={icon} className="w-20 h-20 text-lightGrey ml-10" />}
            <ComboboxInput
              className={classNames(styles.input, { [styles.iconInput]: !!icon })}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={placeholder}
              displayValue={(item: any) => {
                const selected = list.find((row) => row.value === item);

                return !selected ? item : (selected?.label ?? "");
              }}
              disabled={disabled}
            />
            <ComboboxButton className={styles.dropdownButton} disabled={disabled}>
              {!disabled && <Icon name="ChevronRight" className={styles.arrowDown} />}
            </ComboboxButton>
          </div>
          <Transition
            as={Fragment}
            leave="transition ease-in duration-100"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
            afterLeave={() => setQuery("")}
          >
            <ComboboxOptions>
              <DropdownPanel list={filtering} query={query} />
            </ComboboxOptions>
          </Transition>
          {!!error && <p className={styles.errorMessage}>{error?.message}</p>}
        </div>
      </Combobox>
    </div>
  );
};

const DropdownPanel = ({ list, query }: { list: IOption[]; query?: string }) => {
  const containerRef = useRef<HTMLDivElement>(null);

  const [listData, setListData] = useState<IOption[]>([]);

  const onScroll = () => {
    if (containerRef.current) {
      const { scrollTop, clientHeight, scrollHeight } = containerRef.current;

      if (scrollHeight - scrollTop - clientHeight < 20 && listData.length < list.length) {
        setListData((prev) => {
          const page = Math.ceil(prev.length / 100);
          return [...prev, ...list.slice(page * 100, (page + 1) * 100)];
        });
      }
    }
  };

  useEffect(() => {
    setListData(list.slice(0, 100));
  }, [list]);

  return (
    <div ref={containerRef} onScroll={onScroll} className={styles.options}>
      {listData.length === 0 ? (
        query ? (
          <ComboboxOption
            className={({ selected }) => classNames(styles.optionItem, { [styles.active]: selected })}
            value={{ value: query, label: query }}
          >
            <span className={styles.selected}>Add + &quot;{query}&quot;</span>
          </ComboboxOption>
        ) : (
          <div className={styles.notFound}>Nothing found.</div>
        )
      ) : (
        listData.map((item, index) => (
          <ComboboxOption
            key={index}
            className={({ selected }) => classNames(styles.optionItem, { [styles.active]: selected })}
            value={item}
          >
            <span className={styles.selected}>{item.label}</span>
          </ComboboxOption>
        ))
      )}
    </div>
  );
};

export default AddableSearchSelector;
