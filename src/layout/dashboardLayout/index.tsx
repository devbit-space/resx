"use client";
import React, { ReactNode, useEffect } from "react";
import { useRouter } from "next-nprogress-bar";

import AppMenuBar from "@/components/_module/auth/appMenuBar";
import AppContainer from "../container";
import { useMainContext } from "../../context/main";

import { deleteCookie } from "../../services/cookie";
import styles from "./style.module.scss";

type Props = {
  children: ReactNode;
};

const DashboardLayout: React.FC<Props> = ({ children }) => {
  const { getUserData } = useMainContext();
  const router = useRouter();

  const getUserInfo = async () => {
    const data: any = await getUserData();
    if (!data) {
      await deleteCookie("userRefreshToken");
      await deleteCookie("userAccessToken");
      router.push("/");
    }
  };

  useEffect(() => {
    getUserInfo();
  }, []);

  return (
    <AppContainer className={styles.wrapper}>
      <AppMenuBar />
      <section className={styles.body}>
        <div className={styles.mainWrapper}>{children}</div>
      </section>
    </AppContainer>
  );
};

export default DashboardLayout;
