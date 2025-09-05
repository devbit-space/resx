"use client";

import React, { createContext, useState } from "react";

import { IUser } from "@/lib/types/user";
import { getCookies } from "@/services/cookie";
import callServerAction from "@/lib/functions/callServerAction";
import { getUserProfile } from "@/lib/actions/profile/get";

type TMainContext = {
  userData?: IUser;
  setUserData: React.Dispatch<React.SetStateAction<IUser | undefined>>;
  getUserData: () => Promise<IUser | null>;
};

export const MainContext = createContext<TMainContext>({
  setUserData: () => {},
  getUserData: async () => null,
});

export function ContextProvider({ children }: { children: React.ReactNode }) {
  const [userData, setUserData] = useState<IUser>();

  const getUserData = async () => {
    const data = await getCookies(["userRefreshToken"]);
    if (data?.[0]?.length === 0) return null;

    try {
      const res = await callServerAction(getUserProfile);

      if (res?.data?.user) {
        setUserData(res?.data?.user);
        return res?.data?.user;
      }
    } catch {
      return null;
    }
  };

  // useEffect(() => {
  //   if (pathName.includes("user")) {
  //     userType.current = "user";
  //     getUserData();
  //   } else {
  //     userType.current = "driver";
  //     getDriverData();
  //   }
  // }, []);

  return (
    <MainContext.Provider
      value={{
        userData,
        setUserData,
        getUserData,
      }}
    >
      {children}
    </MainContext.Provider>
  );
}

export function useMainContext() {
  const context = React.useContext(MainContext);
  if (context === undefined) {
    throw new Error("useMainContext must be used within a ContextProvider");
  }
  return context;
}
