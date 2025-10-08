"use client";

import Link from "next/link";
import Button, { ButtorStyleEnum } from "../Button/Button";
import useSignInForm from "./useForgotPasswordForm";

export default function ForgotPasswordForm() {
  const { handleForgotPassword, email, setEmail } = useSignInForm();

  return (
    <div className="flex items-center justify-center my-30 bg-gray-50">
      <div className="w-full max-w-md p-6 shadow border border-gray-100 bg-white rounded-md">
        <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
          Zresetuj haslo
        </h2>

        <form onSubmit={handleForgotPassword} className="flex flex-col gap-4">
          <input
            type="text"
            value={email}
            onChange={(e) => setEmail(e?.target?.value)}
            placeholder="Adres email"
            className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-yellow-400"
          />

          <Button variant={ButtorStyleEnum.PRIMARY} type="submit">
            Wyslij link
          </Button>
        </form>
        <p className="text-gray-700 text-sm mt-3">
          Nie masz konta?{" "}
          <Link
            href="/sign-up"
            className="relative group text-amber-600 font-medium hover:text-amber-600"
          >
            <span className="relative after:content-[''] after:absolute after:left-0 after:-bottom-0.5 after:w-0 after:h-[2px] after:bg-yellow-400 after:transition-all after:duration-300 group-hover:after:w-full">
              Zarejestruj się
            </span>
          </Link>
        </p>

        <p className="text-gray-700 text-sm mt-1">
          Pamietasz haslo?{" "}
          <Link
            href="/sign-in"
            className="relative group text-amber-600 font-medium hover:text-amber-600"
          >
            <span className="relative after:content-[''] after:absolute after:left-0 after:-bottom-0.5 after:w-0 after:h-[2px] after:bg-yellow-400 after:transition-all after:duration-300 group-hover:after:w-full">
              Zaloguj sie
            </span>
          </Link>
        </p>
      </div>
    </div>
  );
}
