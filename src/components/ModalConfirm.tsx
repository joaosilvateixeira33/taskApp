import Button from "./Button"

type ModalConfirmProps = {
  title: string
  description: string

  onConfirm: () => void
  onCancel: () => void
}

export default function ModalConfirm({
  title,
  description,
  onConfirm,
  onCancel,
}: ModalConfirmProps) {

  return (

    <div
      className="
        fixed
        inset-0

        bg-black/50

        flex
        items-center
        justify-center

        z-50
      "
    >

      <div
        className="
          bg-white
          dark:bg-zinc-900

          p-6
          rounded-lg
          shadow-lg

          space-y-4

          w-96

          transition-colors
          duration-300
        "
      >

        <h2
          className="
            text-2xl
            font-bold

            text-black
            dark:text-white
          "
        >
          {title}
        </h2>

        <p
          className="
            text-zinc-700
            dark:text-zinc-300
          "
        >
          {description}
        </p>

        <div
          className="
            flex
            justify-end
            gap-4
          "
        >

          <Button
            type="button"

            onClick={onCancel}

            className="
              bg-gray-400
              hover:bg-gray-500

              dark:bg-zinc-700
              dark:hover:bg-zinc-600

              text-white

              px-4
              py-2

              rounded

              transition-colors
              duration-300
            "
          >

            Cancelar

          </Button>

          <Button
            type="button"

            onClick={onConfirm}

            className="
              bg-red-600
              hover:bg-red-700

              dark:bg-red-700
              dark:hover:bg-red-800

              text-white

              px-4
              py-2

              rounded

              transition-colors
              duration-300
            "
          >

            Confirmar

          </Button>

        </div>

      </div>

    </div>

  )
}