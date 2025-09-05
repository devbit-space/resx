import React from "react";
import { PuffLoader } from "react-spinners";

type Props = {
  loading?: boolean;
};

const CustomLoading: React.FC<Props> = ({ loading = false }) => (
  <PuffLoader size={60} color="#f26d21" loading={loading} />
);

export default CustomLoading;
