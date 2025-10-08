import { useState } from "react";

export default function useForgotPasswordForm() {
  const [email, setEmail] = useState<string>("");

  const handleForgotPassword = () => {};

  return {
    handleForgotPassword,
    email,
    setEmail,
  };
}
