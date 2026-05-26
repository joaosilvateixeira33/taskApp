"use client"

import { useEffect, useState } from "react"

import Button from "./Button"

import { Task } from "@/app/page"

import {
  useParams,
  useRouter,
} from "next/navigation"

export default function EditTaskForm() {

  const params = useParams()

  const router = useRouter()

  const [tasks, setTasks] =
    useState<Task[]>([])

  const [title, setTitle] =
    useState("")

  const [description, setDescription] =
    useState("")

  const [status, setStatus] =
    useState("")

  useEffect(() => {

    const tasksStorage =
      localStorage.getItem("tasks")

    if (!tasksStorage) return

    const parsedTasks: Task[] =
      JSON.parse(tasksStorage)

    setTasks(parsedTasks)

    const task =
      parsedTasks[
        Number(params.id)
      ]

    if (task) {

      setTitle(task.title)

      setDescription(
        task.description
      )

      setStatus(task.status)

    }

  }, [params.id])

  function handleSubmit(
    e: React.FormEvent<HTMLFormElement>
  ) {

    e.preventDefault()

    const updatedTasks =
      tasks.map((task, index) =>

        index === Number(params.id)

          ? {

              ...task,

              title,
              description,
              status,

            }

          : task
      )

    setTasks(updatedTasks)

    localStorage.setItem(
      "tasks",
      JSON.stringify(updatedTasks)
    )

    router.push("/")
  }

  return (

    <form
      onSubmit={handleSubmit}

      className="
        space-y-4

        bg-white
        dark:bg-zinc-900

        p-6
        rounded-xl
        shadow-lg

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
        Editar Task
      </h1>

      <div
        className="
          flex
          flex-col
          gap-2
        "
      >

        <label
          htmlFor="title"

          className="
            dark:text-white
          "
        >
          Título:
        </label>

        <input
          id="title"

          type="text"

          value={title}

          onChange={(e) =>
            setTitle(e.target.value)
          }

          className="
            border
            border-blue-700

            p-2
            rounded

            bg-white
            text-black

            dark:bg-zinc-800
            dark:text-white
            dark:border-zinc-700

            outline-none

            transition-colors
            duration-300
          "

          placeholder="
            Adicione o título...
          "
        />

      </div>

      <div
        className="
          flex
          flex-col
          gap-2
        "
      >

        <label
          htmlFor="description"

          className="
            dark:text-white
          "
        >
          Descrição:
        </label>

        <input
          id="description"

          type="text"

          value={description}

          onChange={(e) =>
            setDescription(
              e.target.value
            )
          }

          className="
            border
            border-blue-700

            p-2
            rounded

            bg-white
            text-black

            dark:bg-zinc-800
            dark:text-white
            dark:border-zinc-700

            outline-none

            transition-colors
            duration-300
          "

          placeholder="
            Adicione a descrição...
          "
        />

      </div>

      <div
        className="
          flex
          flex-col
          gap-2
        "
      >

        <label
          htmlFor="status"

          className="
            dark:text-white
          "
        >
          Status:
        </label>

        <select
          id="status"

          value={status}

          onChange={(e) =>
            setStatus(e.target.value)
          }

          className="
            border
            border-blue-700

            p-2
            rounded

            bg-white
            text-black

            dark:bg-zinc-800
            dark:text-white
            dark:border-zinc-700

            outline-none

            transition-colors
            duration-300
          "
        >

          <option value="">
            Nenhum status
          </option>

          <option value="pendente">
            Pendente
          </option>

          <option value="importante">
            Importante
          </option>

          <option value="urgente">
            Urgente
          </option>

        </select>

      </div>

      <Button
        type="submit"

        className="
          bg-green-500
          hover:bg-green-600

          dark:bg-green-700
          dark:hover:bg-green-800

          text-white

          px-4
          py-2

          rounded

          transition-colors
          duration-300
        "
      >

        Atualizar task

      </Button>

    </form>

  )
}