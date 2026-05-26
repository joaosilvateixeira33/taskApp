import { Task } from "@/app/page"

import TaskCard from "./TaskCard"

type TaskListProps = {
  tasks: Task[]

  removeTask: (
    taskId: string
  ) => void
}

export default function TaskList({
  tasks,
  removeTask,
}: TaskListProps) {

  return (

    <div
      className="
        space-y-4
      "
    >

      {
        tasks.map((task, index) => (

          <TaskCard
            key={task.id}

            task={task}

            index={index}

            removeTask={removeTask}
          />

        ))
      }

    </div>

  )
}