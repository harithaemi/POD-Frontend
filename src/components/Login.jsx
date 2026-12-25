
import React, { useState } from 'react';
import { validateLogin } from '../utils/validate';
import { Link, useNavigate } from 'react-router-dom';
import axiosInstance from '../utils/axios';

const Login = () => {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState('');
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

    const validationErrors = validateLogin(formData);
    setErrors(validationErrors);
    setMessage('');

    if (Object.keys(validationErrors).length === 0) {
      try {
        setLoading(true);

        const response = await axiosInstance.post('/login', {
          emailId: formData.email,
          password: formData.password
        });

        console.log("Login response:", response.data);
localStorage.setItem("user", JSON.stringify({
  role: response.data.role,userName: response.data.userName
}));
        if (response.data.role === 'admin') {
          navigate('/adminui', { replace: true });
        } else if (response.data.role === 'driver') {
          navigate('/driverui', { replace: true });
        } else {
          setMessage('Invalid user role');
        }

      } catch (error) {
        console.log("Login error:", error.response?.data);

        setMessage(
          error.response?.data || "Login failed"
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
            <h1>Login</h1>
          </div>

          {message && (
            <p className='text-center text-red-600 text-sm m-2'>
              {message}
            </p>
          )}

          <div className='m-2 mb-0 flex flex-col'>
            <label htmlFor="email" className='mx-2'>
              Email Address
            </label>

            <input
              id="email"
              name="email"
              type='email'
              value={formData.email}
              onChange={handleChange}
              required
              placeholder='your email...'
              className='mx-2 p-2 bg-white dark:bg-black border-2 border-cyan-600 rounded-sm'
            />

            {errors.email && (
              <p className="text-red-600 text-sm mx-2">
                {errors.email}
              </p>
            )}
          </div>

          <div className='m-2 flex flex-col'>
            <label htmlFor="password" className='mx-2'>
              Password
            </label>

            <input
              id="password"
              type='password'
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
              className='mx-2 p-2 bg-white dark:bg-black border-2 border-cyan-600 rounded-sm'
            />

            {errors.password && (
              <p className="text-red-600 text-sm mx-2">
                {errors.password}
              </p>
            )}

            <div className='flex justify-between m-2'>
              <p>New User?</p>
              <Link to="/signup" className='cursor-pointer'>
                SignUp
              </Link>
            </div>

            <div className='flex justify-end mx-2'>
              <Link to="/forgotpassword" className='text-cyan-700 dark:text-cyan-400 hover:underline'>
                Forgot Password?
              </Link>
            </div>

          </div>

          <div className='flex justify-center'>
            <button
              type="submit"
              disabled={loading}
              className='bg-orange-600 text-white m-2 p-2 px-4 rounded-xl hover:bg-amber-700 cursor-pointer disabled:opacity-50'
            >
              {loading ? 'Logging in...' : 'Login'}
            </button>
          </div>

        </form>
      </div>
    </div>
  );
};

export default Login;
