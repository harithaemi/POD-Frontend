
import React, { useState } from 'react';
import { validateSignup } from '../utils/validate';
import axiosInstance from '../utils/axios';
import { Link } from 'react-router-dom';

const SignUp = () => {

  const [formData, setFormData] = useState({
    username: '',
    email: '',
    role: '',
    password: ''
  });

  const [errors, setErrors] = useState({});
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

    const validationErrors = validateSignup(formData);
    setErrors(validationErrors);
    setMessage('');
    setSuccess(false);

    if (Object.keys(validationErrors).length === 0) {

      try {
        setLoading(true);

        const response = await axiosInstance.post('/signup', {
          userName: formData.username,
          emailId: formData.email,
          role: formData.role,
          password: formData.password
        });

        setSuccess(true);
        setMessage(
          'Registration successful! Please check your email and verify your account before logging in.'
        );

        setFormData({
          username: '',
          email: '',
          role: '',
          password: ''
        });

      } catch (error) {
        setSuccess(false);
        setMessage(
          error.response?.data?.message || 'Signup failed. Please try again.'
        );

      } finally {
        setLoading(false);
      }
    }
  };

  return (
    <div className='flex justify-center items-center h-lvh'>
      <div className='md:w-1/4 w-3/4 flex flex-col bg-cyan-600/20 dark:bg-cyan-600/30 p-4 rounded-2xl'>

        <form onSubmit={handleSubmit} noValidate>

          <div className='flex justify-center text-2xl'>
            <h1>SignUp</h1>
          </div>

          {message && (
            <p className={`text-center text-sm m-2 ${
              success ? 'text-green-600' : 'text-red-600'
            }`}>
              {message}
            </p>
          )}

          <div className='m-2 mb-0 flex flex-col'>
            <label htmlFor="username" className='mx-2'>UserName</label>
            <input
              id="username"
              name="username"
              type='text'
              value={formData.username}
              onChange={handleChange}
              required
              placeholder='your name...'
              className='mx-2 p-2 bg-white dark:bg-black border-2 border-cyan-600 rounded-sm'
            />
            {errors.username && (
              <p className="text-red-600 text-sm mx-2">
                {errors.username}
              </p>
            )}
          </div>

          <div className='m-2 flex flex-col'>
            <label htmlFor="email" className='mx-2'>Email Id</label>
            <input
              id="email"
              value={formData.email}
              onChange={handleChange}
              type='email'
              name="email"
              required
              placeholder='your Email...'
              className='mx-2 p-2 bg-white dark:bg-black border-2 border-cyan-600 rounded-sm'
            />
            {errors.email && (
              <p className="text-red-600 text-sm mx-2">
                {errors.email}
              </p>
            )}
          </div>

          <div className='m-2 flex flex-col'>
            <label htmlFor="role" className='mx-2'>Role</label>
            <select
              id="role"
              name="role"
              value={formData.role}
              onChange={handleChange}
              required
              className='mx-2 p-2 bg-white dark:bg-black border-2 border-cyan-600 rounded-sm'
            >
              <option value="" disabled>Choose a role</option>
              <option value="driver">Driver</option>
              <option value="admin">Admin</option>
            </select>

            {errors.role && (
              <p className="text-red-600 text-sm mx-2">
                {errors.role}
              </p>
            )}
          </div>

          <div className='m-2 flex flex-col'>
            <label htmlFor="password" className='mx-2'>Password</label>
            <input
              id="password"
              type='password'
              name="password"
              required
              value={formData.password}
              onChange={handleChange}
              className='mx-2 p-2 bg-white dark:bg-black border-2 border-cyan-600 rounded-sm'
            />

            {errors.password && (
              <p className="text-red-600 text-sm mx-2">
                {errors.password}
              </p>
            )}

            <div className='flex justify-around m-2'>
              <p>Already Have an acct?</p>
              <Link to='/login' className='cursor-pointer'>Login</Link>
            </div>
          </div>

          <div className='flex justify-center'>
            <button
              type="submit"
              disabled={loading}
              className='bg-orange-600 text-white m-2 p-2 px-4 rounded-xl hover:bg-amber-700 cursor-pointer disabled:opacity-50'
            >
              {loading ? 'Signing Up...' : 'SignUp'}
            </button>
          </div>

        </form>
      </div>
    </div>
  );
};

export default SignUp;
