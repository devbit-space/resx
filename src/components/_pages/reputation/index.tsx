"use client";
import React from "react";
import { useRouter } from "next-nprogress-bar";

import Icon from "@/components/_basic/Icon";
import styles from "./styles.module.scss";
import classNames from "classnames";

const MainReputationPage = () => {
  const router = useRouter();

  return (
    <div className={styles.container}>
      <div className={styles.grid}>
        <div className={styles.cardLight}>
          <div>
            <h2 className={styles.titleLight}>Reputation Inbox</h2>
            <p className={classNames(styles.description, styles.textGray)}>The inbox allows you to:</p>
            <ul className={styles.list}>
              <li className={styles.item}>
                <div className="w-20">
                  <Icon name="Check" className={styles.icon_blue} />
                </div>
                <span> See the reviews of your properties </span>
              </li>
              <li className={styles.item}>
                <div className="w-20">
                  <Icon name="Check" className={styles.icon_blue} />
                </div>
                <span> Respond directly to reviews </span>
              </li>
              <li className={styles.item}>
                <div className="w-20">
                  <Icon name="Check" className={styles.icon_blue} />
                </div>
                <span> Explore review themes and sentiment </span>
              </li>
              <li className={styles.item}>
                <div className="w-20">
                  <Icon name="Check" className={styles.icon_blue} />
                </div>
                <span> Filter, search and bookmark reviews for later reference</span>
              </li>
            </ul>
          </div>
          <button
            className={styles.btnLight}
            onClick={() => {
              router.push("/dashboard/reputation/inbox");
            }}
          >
            Go to Reputation Inbox
          </button>
        </div>

        <div className={styles.cardDark}>
          <div>
            <h2 className={styles.titleDark}>Reputation Manager</h2>
            <p className={styles.description}>The reputation manaager allows you to:</p>
            <ul className={styles.list}>
              <li className={styles.item}>
                <div className="w-20">
                  <Icon name="Check" className={styles.icon_white} />
                </div>
                <span> See a cross-platform overview of each property </span>
              </li>
              <li className={styles.item}>
                <div className="w-20">
                  <Icon name="Check" className={styles.icon_white} />
                </div>
                <span> See how AI models perceive your property </span>
              </li>
              <li className={styles.item}>
                <div className="w-20">
                  <Icon name="Check" className={styles.icon_white} />
                </div>
                <span> Invite students to leave reviews </span>
              </li>
              <li className={styles.item}>
                <div className="w-20">
                  <Icon name="Check" className={styles.icon_white} />
                </div>
                <span> Manage search engine and AI perception of your portfolio </span>
              </li>
            </ul>
          </div>
          <button
            className={styles.btnDark}
            onClick={() => {
              router.push("/dashboard/reputation/manager");
            }}
          >
            Go to Reputation Manager
          </button>
        </div>
      </div>
    </div>
  );
};

export default MainReputationPage;
