import React from 'react'
import { useNavigate } from 'react-router-dom';

const Header = () => {
    const navigate = useNavigate();
  return (
       <div className='p-5 absolute bg-linear-to-t from-gray-400/0 to-gray-600/30 flex w-full dark:bg-gray-800 text-cyan-700 dark:text-cyan-300 justify-between items-center'>

     
      <div  className='flex gap-2  items-center'>
        <div className="dropdown dropdown-bottom">
  <button
    tabIndex={0}
    className='dark:bg-orange-50/20 cursor-pointer bg-orange-200/50 border-2 border-orange-600 text-white rounded-full w-14 h-14'
  >
    🚚
  </button>

  <ul className="dropdown-content menu bg-base-100 rounded-box z-50 w-32 p-2 shadow-lg mt-2">
    <li>
      <button onClick={() => navigate('/login')}>
        Logout
      </button>
    </li>
  </ul>
</div>
        <h1 className='md:text-3xl text-2xl'>Dashboard</h1>
       </div>
       <div className='m-2'>
      <label className="toggle text-base-content">
<input type="checkbox" value="dark" className="theme-controller" />

  <svg aria-label="sun" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><g strokeLinejoin="round" strokeLinecap="round" strokeWidth="2" fill="none" stroke="currentColor"><circle cx="12" cy="12" r="4"></circle><path d="M12 2v2"></path><path d="M12 20v2"></path><path d="m4.93 4.93 1.41 1.41"></path><path d="m17.66 17.66 1.41 1.41"></path><path d="M2 12h2"></path><path d="M20 12h2"></path><path d="m6.34 17.66-1.41 1.41"></path><path d="m19.07 4.93-1.41 1.41"></path></g></svg>

  <svg aria-label="moon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><g strokeLinejoin="round" strokeLinecap="round" strokeWidth="2" fill="none" stroke="currentColor"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"></path></g></svg>

</label></div>
    </div>
  )
}

export default Header;
