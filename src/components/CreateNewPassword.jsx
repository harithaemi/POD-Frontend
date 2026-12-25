
import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axiosInstance from '../utils/axios';

const CreateNewPassword = () => {

  const { token } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    password: '',
    confirmPassword: ''
  });

  const [message, setMessage] = useState('');
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setMessage('');
    setSuccess(false);

    if (formData.password !== formData.confirmPassword) {
      setMessage('Passwords do not match');
      return;
    }

    try {
      setLoading(true);

      const response = await axiosInstance.post('/resetpassword', {
        token,
        newPassword: formData.password
      });

      setSuccess(true);
      setMessage(response.data);

      setFormData({
        password: '',
        confirmPassword: ''
      });

      setTimeout(() => {
        navigate('/login');
      }, 2000);

    } catch (error) {
      setMessage(
        error.response?.data || 'Password reset failed'
      );

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className='flex justify-center items-center h-lvh'>
      <div className='md:w-1/4 w-3/4 flex flex-col bg-cyan-600/20 dark:bg-cyan-600/30 p-4 rounded-2xl'>

        <form onSubmit={handleSubmit}>

          <div className='m-2 flex flex-col'>
            <label htmlFor="password" className='mx-2'>
              Create New Password
            </label>

            <input
              id="password"
              type='password'
              placeholder='enter new password'
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
              className='mx-2 p-2 bg-white dark:bg-black border-2 border-cyan-600 rounded-sm'
            />
          </div>

          <div className='m-2 flex flex-col'>
            <label htmlFor="confirmPassword" className='mx-2'>
              Confirm Password
            </label>

            <input
              id="confirmPassword"
              type='password'
              placeholder='enter new password again'
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              required
              className='mx-2 p-2 bg-white dark:bg-black border-2 border-cyan-600 rounded-sm'
            />
          </div>

          {message && (
            <p className={`text-center text-sm m-2 ${
              success ? 'text-green-600' : 'text-red-600'
            }`}>
              {message}
            </p>
          )}

          <div className='flex justify-center'>
            <button
              type="submit"
              disabled={loading}
              className='bg-orange-600 text-white m-2 p-2 px-4 rounded-xl hover:bg-amber-700 cursor-pointer disabled:opacity-50'
            >
              {loading ? 'Saving...' : 'Save'}
            </button>
          </div>

        </form>
      </div>
    </div>
  );
};

export default CreateNewPassword;
