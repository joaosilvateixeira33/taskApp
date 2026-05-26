import { ReactNode } from "react"

type ButtonProps = {
  children: ReactNode

  className?: string

  onClick?: () => void

  type?: "button" | "submit" | "reset"
}

export default function Button({
  children,
  className = "",
  onClick,
  type = "button",
}: ButtonProps) {

  return (

    <button
      type={type}
      onClick={onClick}
      className={`
        px-4
        py-2
        rounded
        cursor-pointer
        transition-colors
        duration-300

        ${className}
      `}
    >

      {children}

    </button>

  )
}