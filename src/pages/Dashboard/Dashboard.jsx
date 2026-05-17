import React, { useState } from "react";
import { Routes,Route } from "react-router-dom";
import Footer from "../../components/Dashborad/Footer/Footer";
import Navbar from "../../components/Dashborad/Navbar/Navbar";
import Sidebar from "../../components/Dashborad/Sidebar/Sidebar";
import HomeDashboard from "./HomeDashboard"
import Users from "./Users"
import Projects from "./Projects"
import TableDashboard from "../../components/ui/TableDashboard/TableDashboard";
import FormDashboard from " ../../../src/components/ui/FormDashboard/FormDashboard";


function Dashboard(){ 

  const [isDraft, setIsDraft] = useState(false);
  return (
    <>
      <Navbar adminName="mohamed" />
        <div className="d-flex">
        <Sidebar isDraft={isDraft} />

        <main className="flex-grow-1 p-4">
         <Routes>
          <Route path="/" element={<HomeDashboard />}/>
          <Route path="/users" element={<Users setIsDraft={setIsDraft} />}>
          {/* First Child */}
          <Route index element={<TableDashboard />} />
          {/* Second Child */}
          <Route path="add" element={<FormDashboard />} />
          </Route>
          <Route path="/projects" element={<Projects/>}/>
         </Routes>
        </main>
        </div>
      <Footer />
    </>
  );
}

export default Dashboard;
