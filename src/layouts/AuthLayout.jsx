import React from 'react';
import { Link, Outlet } from 'react-router';
const AuthLayout = () => {
    return (
    <>
        <div className='bg-base-200 min-h-screen'>
            <div className="flex justify-left pl-[3rem] pt-[1.5rem]">
            <Link to="/" className="btn btn-neutral text-white">
                返回主頁
            </Link>
            </div>
            <main className='w-11/12 mx-auto justify-center'>
                <Outlet></Outlet>
            </main>
        </div>
        
    </>
    );
};

export default AuthLayout;