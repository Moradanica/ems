import { Description, Field, Input, Label } from "@headlessui/react";
import clsx from "clsx";

export default function InputField({ labelName, value, onChange }) {
  return (
    <div className="w-full max-w-md px-4 ">
      <Field>
        <Label
          className="text-lg 
       text-black py-2.5"
        >
          {labelName}
        </Label>
        <Input
          onChange={onChange}
          value={value}
          className={clsx(
            "block w-full rounded-lg border-none bg-white px-3 py-1.5 text-sm/6 text-black",
          )}
        />
      </Field>
    </div>
  );
}
