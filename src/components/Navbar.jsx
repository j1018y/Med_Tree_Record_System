import React, { use } from 'react';
import { Link, NavLink } from 'react-router';
import userImg from '../assets/user.png'
import { AuthContext } from '../provider/AuthProvider';

const Navbar = () => {
    const {user, logOut} = use(AuthContext);
    const handleLogOut =()=>{
        logOut() .then(() => {
                alert("you have successfully log out.");
              })
              .catch((error) => {
                alert(error);
              });
    }

    return (
    <header className="grid grid-cols-3 items-center w-11/12 mx-auto pt-[1.5rem] pb-[0rem]">
      {/* 1. Empty placeholder to balance the grid */}
      <div></div>

      {/* 2. Center cell: the nav links */}
      <div className="flex justify-center gap-8 text-accent">
        <NavLink to="/" className="text-gray-500 font-semibold text-[1.1rem]" >首頁</NavLink>
        <NavLink to="/about" className="text-gray-500 font-semibold text-[1.1rem]">關於系統</NavLink>
        {/* etc… */}
      </div>

      {/* 3. Right cell: login/logout */}
      <div className="flex justify-end items-center gap-4">
        <img src={userImg} alt="user" className="h-8 w-8 rounded-full" />
        {user
          ? <button onClick={handleLogOut} className="btn btn-primary px-12 text-white">登出</button>
          : <Link to="/auth/login" className="btn btn-primary px-12 text-white">登入</Link>
        }
      </div>
    </header>
    );
};

export default Navbar;