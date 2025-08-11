import React from 'react'
import { LogOut, Settings, User } from "lucide-react";
import { useAuthStore } from '../../store/authStore';
import { Link } from 'react-router-dom';

const Navbar = () => {

  const { logout, authUser } = useAuthStore();
  return (

    <>
      <nav className="bg-gray-900 text-white p-4 flex justify-between items-center shadow-md">
        {/* App Name */}
        <div className="text-xl font-bold">ChatterBox</div>

        {/* Navigation Icons */}
        <div className="flex items-center gap-4">
          <button className="p-2 hover:bg-gray-700 rounded-lg">
            <Link to={"/setting"}>
              <Settings size={24} />
            </Link>
          </button>

          {authUser && (
            <>
              <button className="p-2 hover:bg-gray-700 rounded-lg">
                <Link to={"/profile"}>
                  <User size={24} />
                </Link>
              </button>
              <button className="p-2 hover:bg-red-600 rounded-lg" onClick={logout}>
                <LogOut size={24} />
              </button>
            </>
          )}
        </div>
      </nav>
    </>

  )
}

export default Navbar