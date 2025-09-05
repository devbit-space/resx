import React from "react";
import { Rating } from "react-simple-star-rating";

type Props = {
  initialValue?: number;
  iconsCount?: number;
  size?: number;
  readOnly?: boolean;
  fillColor?: string;
  allowFraction?: boolean;
  // eslint-disable-next-line no-unused-vars
  handleClick?: (value: number, index: number, event?: React.MouseEvent<HTMLSpanElement, MouseEvent>) => void;
};

const CustomRating: React.FC<Props> = ({
  initialValue = 0,
  iconsCount = 5,
  size = 35,
  allowFraction = true,
  readOnly = true,
  fillColor = "#F3C63F",
  handleClick,
}) => {
  return (
    <Rating
      allowFraction={allowFraction}
      transition
      initialValue={initialValue}
      iconsCount={iconsCount}
      size={size}
      readonly={readOnly}
      SVGclassName="inline-block text-lightGray"
      fillColor={fillColor}
      onClick={handleClick}
      allowHover={false}
    />
  );
};

export default CustomRating;
