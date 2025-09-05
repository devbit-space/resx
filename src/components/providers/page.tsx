"use client";
import { AppProgressBar as ProgressBar } from "next-nprogress-bar";

export default function ProgressProviders() {
  return <ProgressBar height="4px" options={{ easing: "ease", speed: 500, showSpinner: false }} color={"#f26d21"} />;
}
