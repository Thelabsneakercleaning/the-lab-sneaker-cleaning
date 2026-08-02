import { ReactNode, MouseEventHandler } from "react";

type ButtonProps = {
  children: ReactNode;
  onClick?: MouseEventHandler<HTMLButtonElement>;
  type?: "button" | "submit" | "reset";
};
  

export default function Button({
  children,
  onClick,
  type = "button",
}: ButtonProps) {
  return (
    <button
      type={type}
      onClick={onClick}
      className="
        rounded-2xl
        bg-[#00ADE4]
        px-8
        py-4
        text-white
        font-semibold
        transition-all
        duration-300
        hover:-translate-y-1
        hover:shadow-lg
      "
    >
      {children}
    </button>
  );
}