"use client"

import { useState } from "react"

import Button from "./Button"

import { Task } from "@/app/page"

import { toast } from "sonner"

type TaskFormProps = {
  tasks: Task[]

  setTasks: React.Dispatch<
    React.SetStateAction<Task[]>
  >
}

export default function TaskForm({
  tasks,
  setTasks,
}: TaskFormProps) {

  const [title, setTitle] =
    useState("")

  const [description, setDescription] =
    useState("")

  const [status, setStatus] =
    useState("")

  const [
    editingIndex,
    setEditingIndex
  ] = useState<number | null>(null)

  function handleSubmit(
    e: React.FormEvent<HTMLFormElement>
  ) {

    e.preventDefault()

    if (
      !title ||
      !description ||
      !status
    ) {

      toast.error(
        "Preencha todos os campos."
      )

      return
    }

    const newTask: Task = {

      id: crypto.randomUUID(),

      title,
      description,
      status,

    }

    try {

      if (editingIndex !== null) {

        const updatedTasks =
          tasks.map((task, index) =>

            index === editingIndex

              ? {
                  ...newTask,
                  id: task.id,
                }

              : task
          )

        setTasks(updatedTasks)

        localStorage.setItem(
          "tasks",
          JSON.stringify(updatedTasks)
        )

        toast.success(
          "Tarefa atualizada."
        )

        setEditingIndex(null)

      } else {

        const updatedTasks = [
          ...tasks,
          newTask,
        ]

        setTasks(updatedTasks)

        localStorage.setItem(
          "tasks",
          JSON.stringify(updatedTasks)
        )

        toast.success(
          "Tarefa criada com sucesso."
        )

      }

      setTitle("")
      setDescription("")
      setStatus("")

    } catch {

      toast.error(
        "Erro ao salvar tarefa."
      )

    }

  }

  function editTask(index: number) {

    const task = tasks[index]

    setTitle(task.title)

    setDescription(
      task.description
    )

    setStatus(task.status)

    setEditingIndex(index)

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

        {
          editingIndex !== null

            ? "Atualizar task"

            : "Criar task"
        }

      </Button>

    </form>
  )
}