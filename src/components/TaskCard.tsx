import { Task } from "@/app/page"

import Button from "./Button"

import Link from "next/link"

import { useState } from "react"

import Modal from "./ModalConfirm"

type TaskCardProps = {
  task: Task

  index: number

  removeTask: (
    taskId: string
  ) => void
}

export default function TaskCard({
  task,
  index,
  removeTask,
}: TaskCardProps) {

  const [showModal, setShowModal] =
    useState(false)

  return (

    <>

      <div
        className="
          border

          dark:border-zinc-700

          bg-white
          dark:bg-zinc-900

          p-4

          w-2xl

          rounded-lg
          shadow

          flex
          justify-around
          items-center

          gap-4

          transition-colors
          duration-300
        "
      >

        <h2
          className="
            text-xl
            font-bold

            text-black
            dark:text-white
          "
        >
          {task.title}
        </h2>

        <p
          className="
            text-zinc-700
            dark:text-zinc-300
          "
        >
          {task.description}
        </p>

        <span
          className={`
            text-sm
            font-semibold

            ${
              task.status === "pendente"

                ? "text-blue-500"

              : task.status === "importante"

                ? "text-yellow-500"

              : "text-red-500"
            }
          `}
        >

          {task.status}

        </span>

        <div
          className="
            flex
            gap-4
          "
        >

          <Button
            type="button"

            onClick={() =>
              setShowModal(true)
            }

            className="
              bg-red-600
              hover:bg-red-700

              dark:bg-red-700
              dark:hover:bg-red-800

              text-white

              px-3
              py-1

              rounded

              transition-colors
              duration-300
            "
          >

            Excluir

          </Button>

          <Link href={`/edit/${index}`}>

            <Button
              type="button"

              className="
                bg-green-600
                hover:bg-green-700

                dark:bg-green-700
                dark:hover:bg-green-800

                text-white

                px-3
                py-1

                rounded

                transition-colors
                duration-300
              "
            >

              Editar

            </Button>

          </Link>

        </div>

      </div>

      {

        showModal && (

          <Modal

            title="Excluir task"

            description="
              Tem certeza que deseja
              excluir esta task?
            "

            onCancel={() =>
              setShowModal(false)
            }

            onConfirm={() => {

              removeTask(task.id)

              setShowModal(false)

            }}
          />

        )

      }

    </>

  )
}