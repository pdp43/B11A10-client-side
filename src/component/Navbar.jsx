import React, { use, useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router';
//import logoimage from '../assets/download.png';
import { AuthContext } from '../provider/AuthProvider';
import { toast } from 'react-toastify';
import { Tooltip } from 'react-tooltip';



const Navbar = () => {

  const {user,logOut} = use(AuthContext);

  const handleLogOut = () => {
    logOut()
      .then(() => {
       toast.success('Logout successfull!')
      })
      .catch((error) => {
        console.log(error);
      });
  };

  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'light');

// Apply theme to <html> tag on load or theme change
useEffect(() => {
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem('theme', theme);
}, [theme]);

const toggleTheme = () => {
  setTheme(prevTheme => (prevTheme === 'light' ? 'dark' : 'light'));
};


    return (
        <div className="navbar bg-green-500 shadow-sm border-b border-b-[#0F0F0F]/[10%]">
        <div className="navbar-start bg-green-500">
         <div className="dropdown">
         <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
      </div>
      <ul 
        tabIndex={0}
        className="menu menu-sm  dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2">
        <li ><NavLink to='/' className={({ isActive }) => (isActive ? 'font-bold underline' : '')}>Home</NavLink></li>
        <li ><NavLink to='/allplants' className={({ isActive }) => (isActive ? 'font-bold underline' : '')}>All Plants</NavLink></li>
        <li><NavLink to='/addplants' className={({ isActive }) => (isActive ? 'font-bold underline' : '')}>Add Plant</NavLink></li>
        <li><NavLink to='/myplants' className={({ isActive }) => (isActive ? 'font-bold underline' : '')}>My Plants</NavLink></li>

      </ul>
    </div>
    <div>
      {/* <img className='lg:ml-16 w-[48px]' src={logoimage} alt="logo" /> */}
    </div>
    <Link to='/' className='font-bold text-3xl ml- p-4'>Green<span className='text-orange-300'>Leaf</span></Link>
  </div>
  <div className="navbar-center hidden lg:flex">
    <ul className="menu menu-horizontal px-1">

      <li className='text-xl font-sans'><NavLink to='/' className={({ isActive }) => (isActive ? 'font-bold underline' : '')}>Home</NavLink></li>
      <li className='text-xl font-sans'><NavLink to='/allplants' className={({ isActive }) => (isActive ? 'font-bold underline' : '')}>All Plants</NavLink></li>

      <li className='text-xl font-sans'><NavLink to='/addplants' className={({ isActive }) => (isActive ? 'font-bold underline' : '')}>Add Plant</NavLink></li>
      <li className='text-xl font-sans'><NavLink to='/myplants' className={({ isActive }) => (isActive ? 'font-bold underline' : '')}>My Plants</NavLink></li>

    </ul>
  </div>
   <div className="navbar-end">

    <div>
      <button onClick={toggleTheme} className="md:btn mr-2 md:rounded-full" data-tooltip-id="my-tooltip" data-tooltip-content={theme === 'light' ? 'dark' : 'light'}>
  {theme === 'light' ? '🌙' : '☀️'}
</button>

    </div>


    {user?
    <div>
    <img
          className="w-10  pt-2 rounded-full mr-2"
          src={`${user ? user.photoURL : ''}`}
          alt=""
          data-tooltip-id="my-tooltip" data-tooltip-content={user && user.displayName}
        />
        <Tooltip id="my-tooltip" />
      </div> : ''
      }

     {user ? (
          <button onClick={handleLogOut} className="md:btn md:p-6 md:bg-green-900 md:text-[#FFFFFF] md:rounded-3xl text-base font-semibold hover:bg-green-100 hover:text-black">
            LogOut
          </button>
        ) : (
          <div className='flex flex-row'>
            <Link to='/auth/login' className="md:btn mr-2 md:p-6 md:text-[#FFFFFF] md:rounded-3xl md:bg-green-900  font-semibold hover:bg-green-100 hover:text-black">LogIn</Link>
            <Link to='/auth/register' className="md:btn md:mr-5 lg:mr-10 md:p-6 md:text-[#FFFFFF] md:rounded-3xl md:bg-green-900  font-semibold hover:bg-green-100 hover:text-black">Register</Link>
          </div>
        )}
    
  </div>
  </div>
 );
};

export default Navbar;



{/* <div className="tooltip tooltip-bottom" data-tip="hello">
  <button className="btn">Bottom</button>
</div> */}