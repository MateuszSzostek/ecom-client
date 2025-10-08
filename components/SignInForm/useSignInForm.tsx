import { useState } from "react";
import { useSignInMutation } from "@/client-api/clientApiSlice";
import { RESPONSE_MESSAGE } from "@/client-api/clientApiTypes";
import { useRouter } from "next/navigation";

export const validationMessagesTexts = {
  "user-does-not-exists": "Uzytkownik z podanym email'em nie istnieje.",
  "invalid-credentials": "Nieprawidlowe haslo",
};

export default function useSignInForm() {
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const router = useRouter();
  const [validationMessages, setValidationMessages] = useState<string[]>();

  const [signIn, signInResult] = useSignInMutation();

  const handleSignIn = async (e) => {
    e?.preventDefault();
    const result = await signIn({
      email,
      password,
    });

    if ("data" in result) {
      const message = result?.data?.message;
      console.warn(result?.data?.message);
      if (message?.includes(RESPONSE_MESSAGE.SIGNED_IN_SUCCESSFULLY)) {
        router.push("/");
      }
    } else {
      console.warn("safafas");
      setValidationMessages(result?.error?.message);
    }
  };

  const navigateToSignUp = () => {};

  const navigateToForgotPassword = () => {};

  return {
    handleSignIn,
    navigateToSignUp,
    navigateToForgotPassword,
    email,
    setEmail,
    password,
    setPassword,
    validationMessages,
  };
}
