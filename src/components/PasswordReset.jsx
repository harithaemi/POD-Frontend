
import React, { useState } from 'react';
import axiosInstance from '../utils/axios';

const PasswordReset = () => {

  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    setMessage('');
    setSuccess(false);

    try {
      setLoading(true);

      const response = await axiosInstance.post('/forgotpassword', {
        emailId: email
      });

      setSuccess(true);
      setMessage(response.data);

      setEmail('');

    } catch (error) {
      setSuccess(false);
      setMessage(
        error.response?.data || 'Unable to send reset link.'
      );

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className='flex justify-center items-center h-lvh'>
      <div className='md:w-1/4 w-3/4 flex flex-col bg-cyan-600/20 dark:bg-cyan-600/30 p-4 rounded-2xl'>

        <form onSubmit={handleSubmit}>

          <div className='flex justify-center text-2xl'>
            <h1>Reset your password</h1>
          </div>

          {message && (
            <p className={`text-center text-sm m-2 ${
              success ? 'text-green-600' : 'text-red-600'
            }`}>
              {message}
            </p>
          )}

          <div className='m-2 flex flex-col'>
            <label htmlFor="email" className='mx-2'>
              Email address
            </label>

            <input
              id="email"
              type='email'
              name="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder='name@example.com'
              className='m-2 p-2 bg-white dark:bg-black border-2 border-cyan-600 rounded-sm'
            />
          </div>

          <div className='flex justify-center'>
            <button
              type="submit"
              disabled={loading}
              className='bg-orange-600 text-white m-2 p-2 px-4 rounded-xl hover:bg-amber-700 cursor-pointer disabled:opacity-50'
            >
              {loading ? 'Sending...' : 'Send reset link'}
            </button>
          </div>

        </form>
      </div>
    </div>
  );
};

export default PasswordReset;
