import { useState } from "react";
import Sidebar from "../components/Sidebar";
import DashboardContent from "../components/DashboardContent";

function UserDashboard() {

  const [page,setPage] =
    useState("dashboard");

  return (
<div className="dashboard-container">

    <Sidebar setPage={setPage} />

    <div className="content">
        <DashboardContent
         //   username={}
            role="USER"
        />
    </div>

</div>
    
  );
}

export default UserDashboard;