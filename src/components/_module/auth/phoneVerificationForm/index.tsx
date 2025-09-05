"use client";
import React, { useState } from "react";
import { useSearchParams } from "next/navigation";
import { toast } from "react-toastify";
import { Controller, FieldValues, useForm } from "react-hook-form";
import { useRouter } from "next-nprogress-bar";
import { yupResolver } from "@hookform/resolvers/yup";
import { useMainContext } from "@/context/main";

import Button from "@/components/_basic/Button";
import CodeInput from "@/components/_basic/CodeInput";
import { OTPSchema } from "@/lib/schema/LoginSchema";
import callServerAction from "@/lib/functions/callServerAction";
import { userVerify } from "@/lib/actions/auth";

import styles from "./style.module.scss";

const PhoneVerificationForm = () => {
  const router = useRouter();
  const params = useSearchParams();

  const id = params.get("id");
  const email = params.get("email");

  const { setUserData } = useMainContext();

  const {
    handleSubmit,
    control,
    formState: { errors },
  } = useForm({ resolver: yupResolver(OTPSchema) });

  const [loading, setLoading] = useState(false);

  const onNext = async (data: FieldValues) => {
    if (id) {
      setLoading(true);
      try {
        const res = await callServerAction(userVerify, { id, otp: data.otp });

        setUserData(res.data);
        toast.success("Successfully logged in.");
        router.push("/dashboard/reputation");
      } catch (error: any) {
        toast.error(error.error?.message || error.error || "Something went wrong");
      }
      setLoading(false);
    }
  };

  return (
    <div className={styles.wrapper}>
      <h1 className={styles.heading}>Verification</h1>
      <h2 className="text-center">Please enter code sent to {email ? email : "your phone number"}</h2>
      <form className={styles.formBody} onSubmit={handleSubmit(onNext)}>
        <Controller
          name="otp"
          control={control}
          render={({ field: { onChange } }) => <CodeInput onChange={onChange} error={errors.otp?.message} />}
        />
        <Button className={styles.button} type="submit" isPending={loading} color="secondary">
          Next
        </Button>
      </form>
    </div>
  );
};

export default PhoneVerificationForm;
