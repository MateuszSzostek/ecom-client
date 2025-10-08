"use client";

import Link from "next/link";
import Button, { ButtorStyleEnum } from "../Button/Button";
import useSignInForm, { validationMessagesTexts } from "./useSignInForm";

export default function SignInForm() {
  const {
    handleSignIn,
    email,
    setEmail,
    password,
    setPassword,
    validationMessages,
  } = useSignInForm();

  return (
    <div className="flex items-center justify-center my-30 bg-gray-50">
      <div className="w-full max-w-md p-6 shadow border border-gray-100 bg-white rounded-md">
        <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
          Zaloguj się
        </h2>

        <form onSubmit={handleSignIn} className="flex flex-col gap-4">
          <input
            type="text"
            value={email}
            onChange={(e) => setEmail(e?.target?.value)}
            placeholder="Adres email"
            className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-yellow-400"
          />

          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e?.target?.value)}
            placeholder="Hasło"
            className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-yellow-400"
          />

          {validationMessages?.length > 0 && (
            <div className="mt-1 flex flex-col space-y-1">
              {validationMessages.map((el, index) => (
                <span
                  key={index}
                  className="text-xs text-red-600 flex items-center space-x-1"
                >
                  {/* Ikona błędu */}
                  <svg
                    className="w-4 h-4 flex-shrink-0"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M12 9v2m0 4h.01M12 2a10 10 0 100 20 10 10 0 000-20z"
                    />
                  </svg>
                  {/* Tekst błędu */}
                  <span>{validationMessagesTexts[el.toString()]}</span>
                </span>
              ))}
            </div>
          )}

          <Button variant={ButtorStyleEnum.PRIMARY} type="submit">
            Zaloguj się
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
          Nie pamiętasz hasła?{" "}
          <Link
            href="/forgot-password"
            className="relative group text-amber-600 font-medium hover:text-amber-600"
          >
            <span className="relative after:content-[''] after:absolute after:left-0 after:-bottom-0.5 after:w-0 after:h-[2px] after:bg-yellow-400 after:transition-all after:duration-300 group-hover:after:w-full">
              Zresetuj hasło
            </span>
          </Link>
        </p>
      </div>
    </div>
  );
}
