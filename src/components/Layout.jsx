
import React from 'react';
import Header from './Header';
import { Outlet } from 'react-router-dom';

const Layout = () => {
  return (
    <div className='bg-white dark:bg-black relative min-h-screen'>
      <Header />
      <Outlet />
    </div>
  );
};

export default Layout;
