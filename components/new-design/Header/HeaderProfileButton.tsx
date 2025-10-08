"use client";

import { DoorOpenIcon, UserCircle } from "lucide-react";
import {
  useGetPersonalDataQuery,
  useSignOutMutation,
} from "@/client-api/clientApiSlice";
import { clientApi } from "@/client-api/clientApiSlice";

import Link from "next/link";
import { useDispatch } from "react-redux";

export default function HeaderProfileButton() {
  const dispatch = useDispatch();

  const {
    data: personalData,
    isLoading: isLoadingPersonalData,
    isFetching: isFetchingPersonalData,
  } = useGetPersonalDataQuery({});

  const [signOut, signOutResult] = useSignOutMutation();

  const handleSignOut = async () => {
    const result = await signOut({});
    dispatch(clientApi.util.resetApiState());
  };

  return (
    <>
      <Link href={personalData ? "/profile" : "/sign-in"}>
        <button className="flex flex-col items-center text-gray-600 relative group transition hover:cursor-pointer">
          <UserCircle color="gray" className="w-5 h-5 mb-1" />
          <span className="relative after:content-[''] after:absolute after:left-0 after:-bottom-0.5 after:w-0 after:h-[2px] after:bg-amber-300 after:transition-all after:duration-300 group-hover:after:w-full">
            {!isLoadingPersonalData && personalData ? (
              <>
                <span>{personalData?.firstName} </span>
                <span>{personalData?.lastName} </span>
              </>
            ) : (
              <span>Zaloguj sie</span>
            )}
          </span>
        </button>
      </Link>
      {!isLoadingPersonalData && personalData && (
        <>
          <Link onClick={handleSignOut} href="">
            <button className="flex flex-col items-center text-gray-600 relative group transition hover:cursor-pointer">
              <DoorOpenIcon color="gray" className="w-5 h-5 mb-1" />
              <span className="relative after:content-[''] after:absolute after:left-0 after:-bottom-0.5 after:w-0 after:h-[2px] after:bg-amber-300 after:transition-all after:duration-300 group-hover:after:w-full">
                <span>Wyloguj sie</span>
              </span>
            </button>
          </Link>
        </>
      )}
    </>
  );
}
