import { useState } from "react";
import { useSignUpMutation } from "@/client-api/clientApiSlice";
import { useRouter } from "next/navigation";

export const validationMessagesTexts = {
  "passwords-does-not-match": "Podane hasla nie sa takie same",
  "user-already-exists": "Uzytkownik o podanym adresie email juz istnieje",
  "privacy-policy-must-be-true":
    "Rejestracja wymaga zaakceptowanie polityki prywatnosci",
  "password-must-fit-register-password-regex":
    "Haslo musi zawierac przynajmniej jedna wielka litere, przynajmniej jedna cyfre oraz znak specjalny",
  "email-must-be-an-email": "Podany adres email nie jest prawidlowy",
  "password-must-be-min-8-characters":
    "Haslo musi zawierac przynajmniej 8 znakow",
};

export default function useSignUpForm() {
  const [email, setEmail] = useState<string>("");
  const [firstName, setFirstName] = useState<string>("");
  const [lastName, setLastName] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [passwordRepeat, setPasswordRepeat] = useState<string>("");
  const [privacyPolicy, setPrivacyPolicy] = useState<boolean>(false);
  const [validationMessages, setValidationMessages] = useState<string[]>();

  const router = useRouter();

  const [signUp, signUpResult] = useSignUpMutation();

  const handleSignUp = async (e) => {
    e?.preventDefault();
    setValidationMessages([]);

    const result = await signUp({
      email,
      firstName,
      lastName,
      password,
      passwordRepeat,
      isPrivacyPolicyAccepted: privacyPolicy,
    });

    console.warn(result);

    if ("data" in result) {
      router.push("/sign-in");
    } else {
      setValidationMessages(result?.error?.data?.message);
    }
  };

  const navigateToSignUp = () => {};

  const navigateToForgotPassword = () => {};

  return {
    handleSignUp,
    navigateToSignUp,
    navigateToForgotPassword,
    email,
    setEmail,
    password,
    setPassword,
    passwordRepeat,
    setPasswordRepeat,
    setFirstName,
    setLastName,
    setPrivacyPolicy,
    firstName,
    lastName,
    validationMessages,
  };
}
