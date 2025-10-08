import { ButtonHTMLAttributes, ReactNode } from "react";

export enum ButtorStyleEnum {
  PRIMARY = "primary",
  SECONDARY = "secondary",
  DANGER = "danger",
}

export enum ButtonSizeEnum {
  SMALL = "small",
  MEDIUM = "medium",
  LARGE = "large",
}

type ButtonProps = {
  children: ReactNode;
  variant?: ButtorStyleEnum;
  size?: ButtonSizeEnum;
} & ButtonHTMLAttributes<HTMLButtonElement>;

export default function Button({
  children,
  variant = ButtorStyleEnum.PRIMARY,
  size = ButtonSizeEnum.MEDIUM,
  className = "",
  ...rest
}: ButtonProps) {
  const baseStyles =
    "rounded-sm flex items-center justify-center gap-1 font-semibold shadow-md cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed transition-colors";

  let variantStyles = "";
  switch (variant) {
    case ButtorStyleEnum.PRIMARY:
      variantStyles = "bg-gold text-gray-700 hover:bg-yellow-400";
      break;
    case ButtorStyleEnum.SECONDARY:
      variantStyles = "border border-gray-300 text-gray-700 hover:bg-gray-100";
      break;
    case ButtorStyleEnum.DANGER:
      variantStyles = "bg-red-500 text-white hover:bg-red-600";
      break;
    default:
      variantStyles = "";
      break;
  }

  let sizeStyles = "";
  switch (size) {
    case ButtonSizeEnum.SMALL:
      sizeStyles = "text-xs px-2 py-1";
      break;
    case ButtonSizeEnum.LARGE:
      sizeStyles = "text-base px-6 py-3";
      break;
    case ButtonSizeEnum.MEDIUM:
    default:
      sizeStyles = "text-sm px-4 py-2";
      break;
  }

  return (
    <button
      className={`${baseStyles} ${variantStyles} ${sizeStyles} ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
}
