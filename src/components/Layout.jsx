import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import Searchbar from "./SearchBar";

export default function Layout() {
  return (
    <>
      <Sidebar />
      <main className="flex flex-1 flex-col p-14">
        <Searchbar />
        <Outlet />
      </main>
    </>
  );
}
