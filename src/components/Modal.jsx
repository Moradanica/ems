import { createPortal } from "react-dom";
import {
  Button,
  Description,
  Dialog,
  DialogPanel,
  DialogTitle,
} from "@headlessui/react";
import InputField from "./InputField";

export default function Modal({ column, action, type, onClose, onSubmit }) {
  return createPortal(
    <div
      className="fixed inset-0 z-50 flex 
      items-center justify-center 
      bg-black bg-opacity-50  
      focus:outline-none"
    >
      <div
        className="flex min-h-full 
        items-center 
          justify-center p-4"
      >
        <div
          className="w-full max-w-md 
          rounded-xl bg-white/80 
          p-6 backdrop-blur-2xl 
        duration-300 ease-out 
        closed:transform-[scale(95%)] 
        closed:opacity-0"
        >
          <h3>
            {action} {type}
          </h3>
          {type === "Department" &&
            column
              .filter((c) => c.header !== "")
              .map((c) => <InputField labelName={c.header} />)}
          <div
            className="flex justify-end
        gap-3 mt-4"
          >
            <Button
              className="bg-gray-700 
              px-3
              font-semibold 
              text-white
              hover:bg-gray-600
           "
              onClick={onClose}
            >
              Cancel
            </Button>
            <Button
              className="inline-flex 
              items-center gap-2 
              rounded-md 
              bg-gray-700 px-3 
              py-1.5 text-sm/6 
              font-semibold 
              text-white 
              shadow-inner 
              shadow-white/10 
              focus:outline-white 
              hover:bg-gray-600 
           "
              onClick={onSubmit}
            >
              Save
            </Button>
          </div>
        </div>
      </div>
    </div>,
    document.getElementById("modal"),
  );
}
