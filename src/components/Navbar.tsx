"use client"

import Link from "next/link"
import {
  useEffect,
  useState,
} from "react"

export function Navbar() {

  const [darkMode, setDarkMode] =
    useState(false)

  useEffect(() => {

    const savedTheme =
      localStorage.getItem("theme")

    if (savedTheme === "dark") {

      setDarkMode(true)

    }

  }, [])

  useEffect(() => {

    if (darkMode) {

      document.documentElement
        .classList.add("dark")

      localStorage.setItem(
        "theme",
        "dark"
      )

    } else {

      document.documentElement
        .classList.remove("dark")

      localStorage.setItem(
        "theme",
        "light"
      )

    }

  }, [darkMode])

  return (

    <header
      className="
        bg-blue-500
        text-white
        p-4
        flex
        items-center
        justify-around

        dark:bg-zinc-900
      "
    >

      <Link href="/">

        <h1
          className="
            text-2xl
            font-bold
          "
        >
          My
          <span
            className="
              text-blue-700
              dark:text-blue-400
            "
          >
            Tasks
          </span>
        </h1>

      </Link>

      <nav className="flex gap-4 items-center">

        <Link href="/create">
          Criar task
        </Link>

        <button
          onClick={() =>
            setDarkMode(!darkMode)
          }

          className="
            bg-white
            text-black
            px-4
            py-1
            rounded
            cursor-pointer

            dark:bg-zinc-700
            dark:text-white
          "
        >

          {
            darkMode
              ? "☀️"
              : "🌙"
          }

        </button>

      </nav>

    </header>

  )
}