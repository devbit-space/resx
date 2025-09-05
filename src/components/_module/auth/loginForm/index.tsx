"use client";
import React, { useState } from "react";
import { useRouter } from "next-nprogress-bar";
import { toast } from "react-toastify";
import { Controller, FieldValues, useForm } from "react-hook-form";
import classNames from "classnames";

import Image from "next/image";
import Link from "next/link";
import { yupResolver } from "@hookform/resolvers/yup";
import { useGoogleLogin } from "@react-oauth/google";

import Icon from "@/components/_basic/Icon";
import Input from "@/components/_basic/Input";
import Button from "@/components/_basic/Button";
import callServerAction from "@/lib/functions/callServerAction";
import { LoginSchema } from "@/lib/schema/LoginSchema";
import { userLogin, verifyGoogleToken } from "@/lib/actions/auth";

import styles from "./styles.module.scss";
const LoginForm = () => {
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const {
    handleSubmit,
    register,
    control,
    formState: { errors },
  } = useForm({ resolver: yupResolver(LoginSchema) });

  const onSubmit = async (data: FieldValues) => {
    setLoading(true);
    try {
      const res = await callServerAction(userLogin, {
        email: data.email,
      });

      router.push(`/auth/verify?id=${res?.data?.id}&email=${data.email}`);
    } catch (error: any) {
      toast.error(error?.data?.message ?? "Something went wrong");
    }

    setLoading(false);
  };

  const handleSuccess = async (response: any) => {
    console.log("response: ", response);
    // This is the correct place to call the Server Action
    const result = await verifyGoogleToken(response.access_token);

    if (result.success) {
      router.push("/dashboard");
    } else {
      alert(result.error);
    }
  };

  const login = useGoogleLogin({
    flow: "auth-code",
    scope: "openid email profile ttps://www.googleapis.com/auth/calendar",
    onSuccess: async ({ code }) => {
      console.log("code: ", code);
      // send the code to backend for exchange
      const res = await fetch("/api/auth/google", {
        method: "POST",
        body: JSON.stringify({ code }),
      });
      const data = await res.json();

      if (data.access_token) {
        router.push("/dashboard");
      } else {
        toast.error("Login failed");
      }
    },
    onError: (err) => {
      toast.error(err.error_description ?? "Google login failed");
    },
  });

  return (
    <form className={styles.wrapper} onSubmit={handleSubmit(onSubmit)}>
      <div className={styles.imageSection}>
        <Image src="/Images/logo.png" alt="logoWithCaption" className={styles.logo} width={250} height={80} />
      </div>

      <h1 className={styles.heading}>Sign in</h1>
      <div className={styles.formBody}>
        <div>
          <div className={styles.labelWrapper}>
            <p>Email</p>
          </div>
          <Controller
            name="phone"
            control={control}
            render={({ field: { onChange, value } }) => (
              <Input
                type="text"
                value={typeof value === "string" ? value : ""}
                onChange={onChange}
                className="w-full"
                placeholder="Enter your email"
                register={register("email")}
                icon={<Icon name="Inbox" className="w-25 h-25" />}
                errorMsg={errors.email?.message}
              />
            )}
          />
        </div>
        <div className={classNames(styles.buttonWrapper)}>
          <Button type="submit" className={styles.button} isPending={loading} color="secondary">
            Send Code
          </Button>
        </div>
        <div className={styles.divideWrapper}>
          <div className={styles.divider}></div>
          <span className={styles.text}>OR</span>
          <div className={styles.divider}></div>
        </div>

        <div className={styles.socialIconWrapper}>
          <div className={styles.googleWrapper} onClick={() => login()}>
            <Image src="/Images/google_logo.png" alt="google" width={25} height={25} />
          </div>
          <div className={styles.msWrapper}>
            <Image src="/Images/ms_logo.png" alt="facebook" width={25} height={25} />
          </div>
        </div>
        <p className={styles.text}>
          Don&apos;t have an account?{" "}
          <Link href="" className="text-secondary">
            Click here
          </Link>
        </p>
      </div>
    </form>
  );
};

export default LoginForm;
