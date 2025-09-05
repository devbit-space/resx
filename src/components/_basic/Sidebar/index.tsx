"use client";
import React, { Fragment, ReactNode } from "react";
import classNames from "classnames";
import { Transition, TransitionChild } from "@headlessui/react";

import styles from "./styles.module.scss";

type ModalProps = {
  children: ReactNode;
  show: boolean;
  onClose?: Function;
  className?: string;
};

const Sidebar: React.FC<ModalProps> = ({ children, show = false, onClose = () => {}, className }) => {
  return (
    <>
      <Transition appear show={show} as={Fragment}>
        <div className="fixed inset-0 z-50">
          <TransitionChild
            as={Fragment}
            enter="ease-out duration-300"
            enterFrom="opacity-0"
            enterTo="opacity-100"
            leave="ease-in duration-200"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
          >
            <div className={styles.layer} onClick={() => onClose()} />
          </TransitionChild>
          <div className={classNames(styles.modalWrapper)}>
            <TransitionChild
              as={Fragment}
              enter={"ease-out duration-300"}
              enterFrom="translate-x-full"
              enterTo="translate-0"
              leave={"ease-in duration-200"}
              leaveFrom={"opacity-100 scale-100 translate-0"}
              leaveTo="translate-x-full"
            >
              <div className={classNames(styles.modalContent, className)}>{children}</div>
            </TransitionChild>
          </div>
        </div>
      </Transition>
    </>
  );
};

export default Sidebar;
