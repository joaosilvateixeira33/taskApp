"use client"

import { useEffect, useState }
from "react"

import TaskList
from "@/components/TaskList"

import { Navbar }
from "@/components/Navbar"

export type Task = {
  id: string
  title: string
  description: string
  status: string
}

export default function Home() {

  const [tasks, setTasks] =
    useState<Task[]>([])

  const [filter, setFilter] =
    useState("todas")

  useEffect(() => {

    const tasksStorage =
      localStorage.getItem("tasks")

    if (tasksStorage) {

      setTasks(
        JSON.parse(tasksStorage)
      )

    }

  }, [])

  function removeTask(
    taskId: string
  ) {

    const updatedTasks =
      tasks.filter(
        (task) =>
          task.id !== taskId
      )

    setTasks(updatedTasks)

    localStorage.setItem(
      "tasks",
      JSON.stringify(updatedTasks)
    )

  }

  const filteredTasks =

    filter === "todas"

      ? tasks

      : tasks.filter(
          (task) =>
            task.status === filter
        )

  const filters = [
    "todas",
    "pendente",
    "importante",
    "urgente",
  ]

  return (

    <>
      <Navbar />

      <main
        className="
          flex
          flex-col

          gap-6

          p-10

          min-h-screen

          bg-zinc-100
          dark:bg-zinc-950

          transition-colors
          duration-300
        "
      >

        <h1
          className="
            text-3xl
            font-bold

            text-black
            dark:text-white
          "
        >
          Lista de Tasks
        </h1>

        <div
          className="
            flex
            gap-4
            flex-wrap
          "
        >

          {
            filters.map((item) => (

              <button
                key={item}

                onClick={() =>
                  setFilter(item)
                }

                className={`
                  px-4
                  py-2

                  rounded-lg

                  font-medium

                  transition-colors
                  duration-300

                  ${
                    filter === item

                      ? item === "urgente"

                        ? `
                          bg-red-500
                          text-white
                        `

                      : item === "importante"

                        ? `
                          bg-yellow-500
                          text-white
                        `

                      : `
                          bg-blue-500
                          text-white
                        `

                      : `
                        bg-white
                        dark:bg-zinc-800

                        text-black
                        dark:text-white

                        border
                        border-zinc-300
                        dark:border-zinc-700
                      `
                  }
                `}
              >

                {
                  item.charAt(0)
                    .toUpperCase()

                  + item.slice(1)
                }

              </button>

            ))
          }

        </div>

        {
          filteredTasks.length > 0

            ? (

              <TaskList
                tasks={filteredTasks}
                removeTask={removeTask}
              />

            )

            : (

              <p
                className="
                  text-zinc-600
                  dark:text-zinc-400
                "
              >
                Nenhuma task encontrada.
              </p>

            )
        }

      </main>

    </>
  )
}