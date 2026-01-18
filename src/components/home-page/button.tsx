import React from "react";
import { twMerge } from "tailwind-merge";

type ButtonBaseProps = {
  children: React.ReactNode;
  className?: string;
  asLink?: boolean;
};

// Props when used as a button
type ButtonAsButtonProps = ButtonBaseProps &
  React.ButtonHTMLAttributes<HTMLButtonElement> & {
    asLink?: false;
  };

// Props when used as an anchor
type ButtonAsLinkProps = ButtonBaseProps &
  React.AnchorHTMLAttributes<HTMLAnchorElement> & {
    asLink: true;
  };

type ButtonProps = ButtonAsButtonProps | ButtonAsLinkProps;

const Button: React.FC<ButtonProps> = ({
  children,
  className,
  asLink,
  ...props
}) => {
  const baseClasses = "bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 md:px-6 md:py-3 rounded-md font-raleway font-semibold text-sm md:text-base md:font-bold transition-colors z-10";

  if (asLink) {
    return (
      <a
        className={twMerge(baseClasses, className)}
        {...props as React.AnchorHTMLAttributes<HTMLAnchorElement>}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      className={twMerge(baseClasses, className)}
      {...props as React.ButtonHTMLAttributes<HTMLButtonElement>}
    >
      {children}
    </button>
  );
};

export default Button;