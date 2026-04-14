import { useEffect, useState } from "react";
import Table from "../components/Table";
import Searchbar from "../components/SearchBar";

export default function Employees() {
  const [employees, setEmployees] = useState([]);
  const employeeColumns = [
    {
      header: "ID",
      accessor: "id",
    },
    {
      header: "First Name",
      accessor: "first_name",
    },
    {
      header: "Last Name",
      accessor: "last_name",
    },
    {
      header: "Email",
      accessor: "email",
    },
    {
      header: "Phone",
      accessor: "phone",
    },
    {
      header: "Hire Date",
      accessor: "hire_date",
    },
    {
      header: "Department ID",
      accessor: "department_id",
    },
    {
      header: "Position ID",
      accessor: "position_id",
    },
    {
      header: "Status",
      accessor: "status",
    },
    {
      header: "",
      accessor: "actions",
      isAction: true,
    },
  ];
  useEffect(() => {
    fetch("http://localhost:8080/employee/list").then((data) =>
      data
        .json()
        .then((d) => {
          const formatted = d.map((d) => ({
            ...d,
            hire_date: new Date(d.hire_date).toLocaleDateString(),
          }));
          setEmployees(formatted);
        })
        .catch((err) => console.log(err)),
    );
  }, []);

  function onEdit(id) {}
  function onDelete(id) {}

  return (
    <>
      <div className="flex justify-end">
        <button className="bg-blue-400 p-1.5 border rounded hover:bg-blue-500 hover:text-white">
          Add Employee
        </button>
      </div>
      <Table
        column={employeeColumns}
        data={employees}
        onEdit={onEdit}
        onDelete={onDelete}
      />
    </>
  );
}
