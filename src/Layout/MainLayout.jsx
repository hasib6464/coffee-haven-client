import React from 'react';
import { Outlet } from 'react-router';
import Navbar from '../components/Pages/Common/Navbar';
import Footer from '../components/Pages/Common/Footer';

const MainLayout = () => {
    return (
        <div className='flex flex-col h-screen '>
            <Navbar></Navbar>
           <div className='grow max-w-4/5 mx-auto'>
             <Outlet></Outlet>
           </div>
            <Footer></Footer>
        </div>
    );
};

export default MainLayout;