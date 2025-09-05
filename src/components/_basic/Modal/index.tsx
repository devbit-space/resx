"use client";
import React, { Fragment, ReactNode, useRef } from "react";
import classNames from "classnames";
import { Transition, TransitionChild } from "@headlessui/react";

import useOutsideClick from "../../../hooks/useOutsideClick";
import Icon from "../Icon";
// import Container from "../Container";

import styles from "./styles.module.scss";

type ModalProps = {
  children: ReactNode;
  show: boolean;
  onClose?: Function;
  disabled?: boolean;
  className?: string;
  hideClose?: boolean;
  isSide?: boolean;
  noOverflow?: boolean;
  modalSize?: string;
  size?: "full" | "fit";
  closePosition?: "default" | "corner";
  closeAvailable?: boolean;
};

const Modal: React.FC<ModalProps> = ({
  children,
  show = false,
  onClose = () => {},
  disabled = false,
  className = "",
  modalSize = "",
  hideClose = false,
  isSide = false,
  noOverflow = false,
  closePosition = "default",
  size = "full",
}) => {
  const ref = useRef<HTMLInputElement | null>(null);

  useOutsideClick(ref, () => {
    if (!disabled) onClose();
  });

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
            <div className={styles.layer} />
          </TransitionChild>
          <div
            className={classNames(
              styles.modalWrapper,
              { [styles.bottomSheet]: !isSide },
              { [styles.fullSize]: size === "full", [styles.fitSize]: size !== "full" },
            )}
          >
            <TransitionChild
              as={Fragment}
              enter={"ease-out duration-300"}
              enterFrom={classNames("tablet:opacity-0 tablet:scale-95", {
                "translate-y-full tablet:translate-y-0": !isSide,
                "translate-x-full tablet:translate-x-0": isSide,
              })}
              enterTo={"opacity-100 scale-100 translate-0"}
              leave={"ease-in duration-200"}
              leaveFrom={"opacity-100 scale-100 translate-0"}
              leaveTo={classNames("tablet:opacity-0 tablet:scale-95 ", {
                "translate-y-full tablet:translate-y-0": !isSide,
                "translate-x-full tablet:translate-x-0": isSide,
              })}
            >
              <div
                className={classNames(styles.modal, modalSize, {
                  [styles.sidebar]: isSide,
                  [styles.noOverflow]: noOverflow,
                })}
                ref={ref}
              >
                {!hideClose ? (
                  <button
                    className={classNames(styles.closeIcon, styles[closePosition])}
                    onClick={() => {
                      onClose();
                    }}
                  >
                    <Icon name="Close" className="w-24 h-24" />
                  </button>
                ) : (
                  false
                )}
                <div
                  className={classNames(styles.modalContent, className, {
                    [styles.fullSize]: size === "full",
                  })}
                >
                  {children}
                </div>
              </div>
            </TransitionChild>
          </div>
        </div>
      </Transition>
    </>
  );
};

export default Modal;
