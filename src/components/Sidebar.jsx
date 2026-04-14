import { BsFilePerson } from "react-icons/bs";
import { Link } from "react-router-dom";

export default function Sidebar() {
  const menuItems = [
    { name: "Home", path: "/" },
    { name: "Employees", path: "/employees" },
    { name: "Departments", path: "/departments" },
    { name: "Positions", path: "/positions" },
    { name: "Payroll", path: "/payroll" },
    { name: "Reports", path: "/reports" },
    { name: "Settings", path: "/settings" },
  ];

  return (
    <nav className="bg-[#2b3047] font-semibold flex flex-col min-h-screen w-56 text-white">
      <h1 className="flex items-center gap-2 text-xl p-4">
        <BsFilePerson />
        EMS
      </h1>
      <ul className="p-4 flex flex-col gap-3">
        {menuItems.map((d) => (
          <li key={d.name} className="p-2">
            <Link
              to={d.path}
              className="w-full text-left p-2 rounded text-white !no-underline hover:bg-[#4b4670] "
            >
              {d.name}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
