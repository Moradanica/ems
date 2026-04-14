import { createPortal } from "react-dom";
import { useState } from "react";

export default function AddModal({ handleAdd, type, onClose }) {
  const [formData, setFormData] = useState(null);

  function handleInput(key, e) {
    setFormData((prevValue) => ({
      ...prevValue,
      [key]: e.target.value,
    }));
  }

  return createPortal(
    <form onSubmit={handleAdd}>
      <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
        <div className="bg-white px-12 py-7 rounded flex flex-col ">
          <div className="text-left pb-3.5">
            <h1>Add {type}</h1>
          </div>

          <div className="py-6 px-4">
            <ul className="list-none p-0 m-0">
              <li>
                <label htmlFor="name"></label>
                <input className=" bg-gray-300 p-1" type="text" name="name" />
                <input
                  className=" bg-gray-300 p-1"
                  type="text"
                  name="description"
                />
              </li>
            </ul>
          </div>
          <div className="flex place-self-end gap-3">
            <button
              className="bg-transparent hover:bg-blue-500 text-blue-700 font-semibold  py-2 px-4 border border-blue-500 hover:border-transparent rounded"
              onClick={onClose}
            >
              Cancel
            </button>

            <button className=" bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-full ">
              Save
            </button>
          </div>
        </div>
      </div>
    </form>,
    document.getElementById("modal"),
  );
}
