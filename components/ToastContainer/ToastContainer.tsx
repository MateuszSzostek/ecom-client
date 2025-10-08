"use client";

import React, { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { RootState, AppDispatch } from "@/config/store";
import { removeToast, ToastItem } from "@/client-api/toastsStore";
import "./ToastContainer.css";

export const ToastContainer = () => {
  const toasts = useSelector((state: RootState) => state.toastStore.toasts);
  const dispatch = useDispatch<AppDispatch>();

  useEffect(() => {
    toasts.forEach((toast) => {
      const timer = setTimeout(() => {
        dispatch(removeToast(toast.id));
      }, 4000);
      return () => clearTimeout(timer);
    });
  }, [toasts, dispatch]);

  return (
    <div className="fixed top-4 right-4 z-50 flex flex-col gap-2">
      {toasts.map((t: ToastItem) => {
        let bgColor = "bg-gray-700";
        if (t.type === "success") bgColor = "bg-green-600";
        if (t.type === "error") bgColor = "bg-red-600";

        return (
          <div
            key={t.id}
            className={`toast ${bgColor} text-white px-4 py-2 rounded shadow-md flex justify-between items-center`}
          >
            <span>{t.message}</span>
            <button
              onClick={() => dispatch(removeToast(t.id))}
              className="ml-4 font-bold"
            >
              ×
            </button>
          </div>
        );
      })}
    </div>
  );
};
