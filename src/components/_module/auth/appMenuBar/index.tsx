"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import Avatar from "react-avatar";
import classNames from "classnames";
import { useRouter } from "next-nprogress-bar";
import Image from "next/image";

import { useMainContext } from "@/context/main";
import { deleteCookie } from "@/services/cookie";
import { defaultPhotoUrl, userMenubarLinkItems } from "@/lib/constant";
import Icon from "@/components/_basic/Icon";
import styles from "./style.module.scss";

const AppMenuBar = () => {
  const router = useRouter();
  const { userData } = useMainContext();
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const userName = `${userData?.FirstName ?? ""} ${userData?.LastName ?? ""}`;

  const handleLogOut = () => {
    deleteCookie("userRefreshToken");
    deleteCookie("userAccessToken");
    window.location.href = "/";
  };

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <>
      <header className={`${styles.header} hidden md:flex`}>
        <div className={styles.logo}>
          <Image src="/Images/logo.png" alt="logoWithCaption" width={150} height={50} />
        </div>

        <nav className={styles.nav}>
          {userMenubarLinkItems.map((item, index) => (
            <Link
              key={index}
              href={item.link}
              className={classNames(styles.navItem)}
              target={item.newTab ? "_blank" : "_self"}
            >
              {item.label}
            </Link>
          ))}

          <Link href="/help" className={styles.navItem}>
            <Icon name="Help" className="!w-20 !h-20 fill-[#8C8D8BFF]" />
          </Link>

          <div className={styles.avatarWrapper} ref={dropdownRef}>
            <button onClick={() => setOpen((prev) => !prev)}>
              <Avatar
                src={userData?.photoUrl ?? defaultPhotoUrl}
                name={userName}
                size="35"
                round={true}
                className="cursor-pointer mr-15"
              />
            </button>

            {open && (
              <div className={styles.dropdown}>
                <Link href="/profile" className={styles.dropdownItem}>
                  Profile
                </Link>
                <button onClick={handleLogOut} className={styles.dropdownItem}>
                  Logout
                </button>
              </div>
            )}
          </div>
        </nav>
      </header>

      <aside className={`${styles.sidebar} md:hidden`}>
        <div className="flex items-center justify-center py-6">
          <Image src="/Images/logo.png" alt="logo" width={150} height={50} />
        </div>

        <div className="flex flex-col gap-3 p-5">
          {userMenubarLinkItems.map((item, index) => (
            <Link key={index} href={item.link} className={styles.sidebarItem} target={item.newTab ? "_blank" : "_self"}>
              {item.label}
            </Link>
          ))}

          <Link href="/help" className={styles.sidebarItem}>
            Help
          </Link>

          <div className="mt-6 border-t border-gray pt-4 ">
            <Link href="/profile" className={styles.sidebarItem}>
              Profile
            </Link>
            <button onClick={handleLogOut} className={styles.sidebarItem}>
              Logout
            </button>
          </div>
        </div>
      </aside>
    </>
  );
};

export default AppMenuBar;
