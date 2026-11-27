import { useState } from "react";
import Sidebar from "../components/Sidebar";
import DashboardContent from "../components/DashboardContent";
import UsersList from "../components/UsersList";
import AdminList from "../components/AdminList";

function AdminDashboard() {

  const [page,setPage] =
    useState("dashboard");

  return (

    <div className="container">

      <Sidebar
        role="ADMIN"
        setPage={setPage}
      />

      <div className="content">

        {page==="dashboard" &&
          <DashboardContent
            username="Sneha"
            role="ADMIN"
          />
        }

        {page==="users" &&
          <UsersList />
        }

        {page==="admins" &&
          <AdminList />
        }

      </div>

    </div>
  );
}

export default AdminDashboard;