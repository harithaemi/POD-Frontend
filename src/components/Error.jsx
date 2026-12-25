
import React from 'react';
import { useRouteError, Link } from 'react-router-dom';

const Error = () => {
  const error = useRouteError();

  return (
    <div className='flex flex-col justify-center items-center min-h-screen text-center p-4'>

      <h1 className='text-5xl font-bold text-red-600 mb-4'>
        Oops!
      </h1>

      <h2 className='text-2xl font-semibold mb-2'>
        Something went wrong
      </h2>

      <p className='text-gray-600 dark:text-gray-300 mb-4'>
        {error?.statusText || error?.message || 'Page not found'}
      </p>

      <Link
        to='/login'
        className='bg-orange-600 text-white px-5 py-2 rounded-md hover:bg-orange-700'
      >
        Go to Login
      </Link>

    </div>
  );
};

export default Error;
