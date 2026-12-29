import { Outlet, useLocation } from "react-router-dom";

import { useEffect, useState } from "react";

import AdminSidebar from "../Features/Dashboard/Components/AdminSidebar";
import AdminHeader from "../Features/Dashboard/Components/AdminHeader";
import MobileHeader from "../Features/Dashboard/Components/MobileHeader";
import MobileSidebar from "../Features/Dashboard/Components/MobileSidebar";
import RHAdminSidebar from "../Features/Dashboard/Components/RHAdminSidebar";
import RHMobileSidebar from "../Features/Dashboard/Components/RHMobileSidebar";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function AdminLayout() {

  const [isVisible, setIsVisible] = useState(false);
  const [selectedDashboard, setSelectedDashboard] = useState("Dollarfar");

  const location = useLocation()?.pathname;

  useEffect(() => {
    if (location === "/dashboard") {
      localStorage.setItem("selectedDashboard", "Dollarfar");
      setSelectedDashboard("Dollarfar");
    }
    if (location === "/rh-dashboard") {
      localStorage.setItem("selectedDashboard", "RetirHow");
      setSelectedDashboard("RetirHow");
    }
  }, [location]);

  return (
    <main className="flex dark:bg-gray-900 dark:text-gray-100">
      <AdminHeader
        setSelectedDashboard={setSelectedDashboard}
        selectedDashboard={selectedDashboard}
      />
      <MobileHeader
        setIsVisible={setIsVisible}
        isVisible={isVisible}
        selectedDashboard={selectedDashboard}
        setSelectedDashboard={setSelectedDashboard}
      />

      {selectedDashboard === "Dollarfar" ? (
        <AdminSidebar setIsVisible={setIsVisible} isVisible={isVisible} />
      ) : (
        <RHAdminSidebar setIsVisible={setIsVisible} isVisible={isVisible} />
      )}

      {selectedDashboard === "Dollarfar" ? (
        <MobileSidebar setIsVisible={setIsVisible} isVisible={isVisible} />
      ) : (
        <RHMobileSidebar
          setIsVisible={setIsVisible}
          isVisible={isVisible}
          selectedDashboard={selectedDashboard}
          setSelectedDashboard={setSelectedDashboard}
        />
      )}
      <section className="mt-20 md:ml-64 dark:bg-gray-800 w-full p-5 rounded-md duration-300 overflow-x-hidden">
        <Outlet />
      </section>
      <ToastContainer />
    </main>
  );
}
