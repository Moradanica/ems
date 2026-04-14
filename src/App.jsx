import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./App.css";
import Layout from "./components/Layout";
import Dashboard from "./pages/Dashboard";
import EmployeesPage from "./pages/EmployeesPage";
import DepartmentsPage from "./pages/DepartmentsPage";
import PageNotAvailable from "./pages/PageNotAvailable";

function App() {
  return (
    <div className="bg-[#cedbe7] min-h-screen flex">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Dashboard />} />
            <Route path="/employees" element={<EmployeesPage />} />
            <Route path="/departments" element={<DepartmentsPage />} />
            <Route path="*" element={<PageNotAvailable />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
