"use client"

import { Navbar } from "@/components/Navbar"
import TaskForm from "@/components/TaskForm"
import { useEffect, useState } from "react"
import { Task } from "../page"

export default function Create() {

  const [tasks, setTasks] = useState<Task[]>([])

  useEffect(() => {

    const tasksStorage =
      localStorage.getItem("tasks")

    if (tasksStorage) {

      setTasks(
        JSON.parse(tasksStorage)
      )

    }

  }, [])

  return (
    <>
      <Navbar />

      <main className="
        p-10
        flex
        justify-center
      ">

        <div className="
          bg-white
          p-10
          rounded-xl
          shadow-lg
          w-full
          max-w-xl
        ">

          <h1 className="
            text-3xl
            font-bold
            mb-6
          ">
            Cadastro Task
          </h1>

          <TaskForm
            tasks={tasks}
            setTasks={setTasks}
          />

        </div>

      </main>
    </>
  )
}