import EditTaskForm
from "@/components/EditTaskForm"
import { Navbar } from "@/components/Navbar"

export default function EditPage() {

  return (

    <>
        <Navbar/>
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
        ">

            <h1 className="
            text-3xl
            font-bold
            mb-6
            ">
            Editar Task
            </h1>

            <EditTaskForm />

        </div>

        </main>
    </>

    

  )
}