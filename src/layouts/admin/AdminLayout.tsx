import { Outlet } from "react-router-dom";
import "./AdminLayout.css";

export const AdminLayout = () => (
  <div className="admin-layout">
    <h1>Admin Layout</h1>
    <main>
      <Outlet />
    </main>
  </div>
);
