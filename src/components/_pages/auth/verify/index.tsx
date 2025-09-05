import React, { Suspense } from "react";
import PhoneVerificationForm from "@/components/_module/auth/phoneVerificationForm";

const PhoneVerificationPage = () => (
  <Suspense>
    <PhoneVerificationForm />
  </Suspense>
);

export default PhoneVerificationPage;
