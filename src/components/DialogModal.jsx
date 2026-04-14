import { Button, Dialog, DialogPanel, DialogTitle } from "@headlessui/react";
import { useState } from "react";
import InputField from "./InputField";
InputField;

export default function DialogModal({
  action,
  type,
  isModalOpen,
  onClose,
  record,
  column,
}) {
  const [formData, setFormData] = useState("");

  console.log(formData);
  return (
    <>
      <Dialog
        open={isModalOpen}
        as="div"
        className="relative z-10 focus:outline-none"
        onClose={() => {}}
      >
        <div className="fixed inset-0 z-10 w-screen overflow-y-auto bg-black/50">
          <div className="flex min-h-full items-center justify-center p-4">
            <DialogPanel
              transition
              className="w-full max-w-md rounded-xl bg-white/95 p-6 backdrop-blur-2xl duration-200 ease-out data-closed:transform-[scale(95%)] data-closed:opacity-0"
            >
              <DialogTitle
                as="h3"
                className="text-base/7 font-medium text-black"
              >
                {action} {type}
              </DialogTitle>
              {type === "Department" &&
                column
                  .filter((c) => c.header !== "" && c.accessor !== "actions")
                  .map((c) => (
                    <InputField
                      key={c.accessor}
                      labelName={c.header}
                      value={record?.[c.accessor] || ""}
                      onChange={(e) =>
                        setFormData((prev) => ({
                          ...prev,
                          [c.accessor]: e.target.value,
                        }))
                      }
                    />
                  ))}

              <div className="mt-4 flex justify-end gap-2">
                <Button
                  className="inline-flex items-center gap-2 rounded-md bg-gray-700 px-3 py-1.5 text-sm/6 font-semibold text-white shadow-inner shadow-white/10  
                 hover:bg-gray-600 active:bg-gray-800"
                  onClick={onClose}
                >
                  Cancel
                </Button>
                <Button
                  className="inline-flex items-center gap-2 rounded-md bg-gray-700 px-3 py-1.5 text-sm/6 font-semibold text-white shadow-inner shadow-white/10 hover:bg-gray-600 active:bg-gray-800
                  
                  "
                  onClick={onClose}
                >
                  Save
                </Button>
              </div>
            </DialogPanel>
          </div>
        </div>
      </Dialog>
    </>
  );
}
