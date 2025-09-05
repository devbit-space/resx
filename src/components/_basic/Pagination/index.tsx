import React from "react";
import ReactPaginate from "react-paginate";
import Icon from "../Icon";

import styles from "./styles.module.scss";

type PaginationProps = {
  setCurrentPage?: Function;
  currentPage?: number;
  totalLength?: number;
  limit?: number;
  disabled?: boolean;
};

const Pagination: React.FC<PaginationProps> = ({
  setCurrentPage = () => {},
  currentPage = 1,
  totalLength,
  limit = 10,
  disabled = false,
}) => {
  const items = [...Array(totalLength).keys()];
  const itemsPerPage = limit;
  const pageCount = Math.ceil(items.length / itemsPerPage);

  return totalLength ? (
    <ReactPaginate
      breakLabel="..."
      nextLabel={
        <div className={styles.icon}>
          <Icon name="ChevronRight" className="w-15 h-15" />
        </div>
      }
      onPageChange={(event) => {
        if (event.selected !== currentPage - 1 && !disabled) setCurrentPage(+event.selected + 1);
      }}
      pageRangeDisplayed={3}
      marginPagesDisplayed={1}
      pageCount={pageCount}
      previousLabel={
        <div className={styles.icon}>
          <Icon name="ChevronLeft" className="w-15 h-15" />
        </div>
      }
      containerClassName={styles.content}
      pageClassName={styles.page}
      activeClassName={styles.selected}
      pageLinkClassName={styles.pageLink}
      previousLinkClassName={styles.pageLink}
      nextLinkClassName={styles.pageLink}
      breakClassName={styles.pageLink}
      initialPage={currentPage - 1}
    />
  ) : null;
};

export default Pagination;
