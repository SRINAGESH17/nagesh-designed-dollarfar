import { DarkModeSwitch } from "react-toggle-dark-mode";
import { useGetMeQuery } from "../../../redux/features/APIEndpoints/userApi/userApi";
import useTheme from "../../../hooks/useTheme";
import { useEffect, useState } from "react";
import { Select } from "antd";
import { Link, useNavigate } from "react-router-dom";
interface IUser {
  _id: string;
  name: string;
  email: string;
  phone: string;
  city: string;
  designation: string;
  profileImg: string;
  user: string;
  isDeleted: boolean;
  createdAt: string;
  updatedAt: string;
}

interface AdminHeaderProps {
  setSelectedDashboard: (dashboard: string) => void;
  selectedDashboard: string;
}

export default function AdminHeader({
  setSelectedDashboard,
  selectedDashboard,
}: AdminHeaderProps) {
  const { data } = useGetMeQuery(undefined);
  const user: IUser = data?.data || {};

  // Dark Mode Implementation
  const [theme, setTheme] = useTheme();

  const [isDarkMode, setDarkMode] = useState(false);

  const toggleDarkMode = (checked: boolean) => {
    setDarkMode(checked);
    if (typeof setTheme === "function") {
      setTheme(checked ? "dark" : "light");
    }
  };

  useEffect(() => {
    const isDarkMode = document.documentElement.classList.contains("dark");
    setDarkMode(isDarkMode);
  }, [theme]);

  const navigate = useNavigate();

  const handleChange = (value: string) => {
    setSelectedDashboard(value);
    localStorage.setItem("selectedDashboard", value);
    // Navigate to different routes based on selection
    if (value === "Dollarfar") {
      navigate("/dashboard");
    } else if (value === "Retirehow") {
      navigate("/rh-dashboard");
    }
  };

  useEffect(() => {
    const storedDashboard = localStorage.getItem("selectedDashboard");
    if (storedDashboard) {
      setSelectedDashboard(storedDashboard);
    }
  }, [setSelectedDashboard]);

  return (
    <header className="w-full fixed z-50 h-[80px] shadow-lg bg-white dark:bg-gray-800 md:flex hidden items-center justify-between p-5">
      <div className="flex-1">
        <div className="flex items-center gap-10">
          <h3 className="font-bold text-2xl text-gray-900 dark:text-white">
            {selectedDashboard === "Dollarfar" ? (
              <Link to="/dashboard">Dollarfar</Link>
            ) : (
              <Link to="/rh-dashboard">Retirehow</Link>
            )}
          </h3>
          <Select
            defaultValue="Dollarfar"
            value={selectedDashboard}
            size="large"
            style={{ width: 120 }}
            onChange={handleChange}
            options={[
              { value: "Dollarfar", label: "Dollarfar" },
              { value: "Retirehow", label: "Retirehow" },
            ]}
          />
        </div>
      </div>
      <div className="flex items-center gap-3">
        {user?.profileImg ?
          (
            <div className="border-[1px] border-brand-navy dark:border-gray-600 rounded-full p-[2px]">

              <img
                className="w-[50px] h-[50px] rounded-full"
                src={user?.profileImg}
                alt="Admin Profile Image"
              />
            </div>
          )
          :
          <div className="text-gray-800 bg-gray-200 rounded-full w-12 min-w-12 h-12 min-h-12 flex items-center justify-center">
            <p className="text-lg">{user?.name?.[0]}</p>
          </div>
        }
        <DarkModeSwitch
          sunColor="orange"
          checked={isDarkMode}
          onChange={toggleDarkMode}
          size={30}
        />
      </div>
    </header>
  );
}
