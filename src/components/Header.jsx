import React from 'react';
import logo from "../assets/logo.png"
import { format } from 'date-fns';
const Header = () => {
    return (
        <div className='mt-10 flex justify-center items-center flex-col gap-6'>
          <h1 className="text-[3rem] font-bold ">家族樹紀錄系統</h1>
          <p className="font-bold text-gray-600">一款直觀且精準的家族結構紀錄工具，讓您輕鬆、準確地記錄家族結構 </p>
        </div>
    );
};

export default Header;