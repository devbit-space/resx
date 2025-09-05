import React from "react";
import { Range, getTrackBackground } from "react-range";

import styles from "./styles.module.scss";

type Props = {
  min: number;
  max: number;
  value: number[];
  setValue: React.Dispatch<React.SetStateAction<number[]>>;
  unit?: string;
};

const CustomRange: React.FC<Props> = ({ min, max, value, setValue, unit }) => (
  <Range
    step={10}
    min={min}
    max={max}
    onChange={(val) => {
      setValue(val);
    }}
    values={value}
    renderTrack={({ props, children }) => (
      <div
        {...props}
        className={styles.line}
        style={{
          background: getTrackBackground({
            values: value,
            colors: ["#293E6B", "#FFDDAA"],
            min: min,
            max: max,
          }),
        }}
      >
        {children}
      </div>
    )}
    renderThumb={({ props }) => (
      <div {...props} className={styles.roll} key={value.toString()}>
        <div className={styles.valueBox}>
          <p>{value[0] + (unit ? " " + unit : "")}</p>
        </div>
      </div>
    )}
  />
);

export default CustomRange;
