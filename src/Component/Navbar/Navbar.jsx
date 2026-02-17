import React, { useState, useContext } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { UserContext } from '../../Context/UserContext';

export default function Navbar() {

  const [isOpen, setIsOpen] = useState(false);
  const { user, setUser } = useContext(UserContext);
  const navigate = useNavigate();

  function handleLogout() {
    localStorage.removeItem("token");
    setUser(null);
    setIsOpen(false);
    navigate("/login");
  }

  return (
    <nav className="bg-slate-950 text-white sticky w-full z-20 top-0 border-b">
      <div className="max-w-screen-xl flex flex-wrap items-center justify-between mx-auto p-4">

        <Link to="/" className="flex items-center space-x-3">
          <img
            src="https://flowbite.com/docs/images/logo.svg"
            className="h-7"
            alt="Logo"
          />
        </Link>

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-2 cursor-pointer"
        >
          <i className="fa-solid fa-bars"></i>
        </button>

        <div className={`${isOpen ? 'block' : 'hidden'} w-full md:block md:w-auto`}>
          <ul className="flex flex-col md:flex-row md:space-x-6 p-4 md:p-0 mt-4 md:mt-0">

            {user ? (
              <li>
                <div className="flex items-center gap-3">

                  <Link 
                    to="/editprofile" 
                    onClick={() => setIsOpen(false)}
                    className="font-medium hover:text-blue-400"
                  >
                    Edit Profile
                  </Link>

                  <Link 
                    to="/profile" 
                    onClick={() => setIsOpen(false)}
                    className="font-medium hover:text-blue-400"
                  >
                    Profile
                  </Link>

                  <img
                    className="w-10 h-10 rounded-full"
                    src={user.photo}
                    alt={user.name}
                  />

                  <span className="font-medium">
                    Hello, {user.name}
                  </span>

                  <i
                    onClick={handleLogout}
                    className="fa-solid fa-arrow-right-from-bracket cursor-pointer text-red-400 hover:text-red-600 transition"
                  ></i>

                </div>
              </li>
            ) : (
              <>
                <li>
                  <NavLink
                    to="/login"
                    onClick={() => setIsOpen(false)}
                    className="block py-2 px-3 hover:text-blue-400"
                  >
                    Login
                  </NavLink>
                </li>

                <li>
                  <NavLink
                    to="/register"
                    onClick={() => setIsOpen(false)}
                    className="block py-2 px-3 hover:text-blue-400"
                  >
                    Register
                  </NavLink>
                </li>
              </>
            )}

          </ul>
        </div>
      </div>
    </nav>
  );
}
