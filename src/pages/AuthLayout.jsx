import React from 'react';
import Navbar from '../component/Navbar';
import { Outlet } from 'react-router';
import Footer from '../component/Footer';

const AuthLayout = () => {
    return (
        <div className=''>
            <header>
                <Navbar></Navbar>
            </header>
            <main className=''>
            <Outlet></Outlet>
            </main>
            <Footer></Footer>
            
        </div>
    );
};

export default AuthLayout;