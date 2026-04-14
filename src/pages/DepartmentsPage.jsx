import { useEffect, useState } from "react";
import Table from "../components/Table";
import DialogModal from "../components/DialogModal";

export default function Departments() {
  const [departments, setDepartments] = useState([]);
  const [selectedDepartment, setSelectedDepartment] = useState({});
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalAction, setModalAction] = useState("");
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);

  const departmentColumns = [
    {
      header: "ID",
      accessor: "id",
    },
    {
      header: "Name",
      accessor: "name",
    },
    {
      header: "Description",
      accessor: "description",
    },
    {
      header: "",
      accessor: "actions",
      isAction: true,
    },
  ];

  useEffect(() => {
    fetch("http://localhost:8080/departments").then((data) =>
      data
        .json()
        .then((d) => {
          setDepartments(d);
        })
        .catch((err) => console.log(err)),
    );
  }, []);

  function handleUpdate(formData) {
    fetch(`http://localhost:8080/department/${formData.id}`, {
      method: "PUT",
      body: JSON.stringify(formData),
      headers: { "Content-Type": "application/json" },
    })
      .then((response) => response.json())
      .then((updatedDepartment) => {
        console.log("Updated Department from server:", updatedDepartment);
        setDepartments((prevData) =>
          prevData.map((department) =>
            department.id === updatedDepartment.id
              ? updatedDepartment
              : department,
          ),
        );

        setSelectedDepartment(updatedDepartment);
      });
  }

  function handleAdd() {
    setIsModalOpen(true);
    setModalAction("Add");
  }
  function onEdit(selectedRow) {
    setSelectedDepartment(selectedRow);
    setIsModalOpen(true);
    setModalAction("Edit");
  }
  function onDelete() {}

  return (
    <>
      <div className="flex justify-end">
        <button
          onClick={(e) => handleAdd(e, "department")}
          className="bg-blue-400 p-1.5 border rounded hover:bg-blue-500 hover:text-white"
        >
          Add Department
        </button>
      </div>
      <Table
        column={departmentColumns}
        data={departments}
        onEdit={onEdit}
        onDelete={onDelete}
      />
      {
        <DialogModal
          isModalOpen={isModalOpen}
          column={departmentColumns}
          action={modalAction}
          record={modalAction === "Edit" ? selectedDepartment : ""}
          type="Department"
          onClose={() => setIsModalOpen(false)}
        />
      }
      {selectedDepartment.name} //line 98
    </>
  );
}
