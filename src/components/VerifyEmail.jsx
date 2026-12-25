
import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axiosInstance from '../utils/axios';

const VerifyEmail = () => {
    const { token } = useParams();
    const navigate = useNavigate();

    const [message, setMessage] = useState('Verifying your email...');
    const [success, setSuccess] = useState(false);

    useEffect(() => {
        const verifyEmail = async () => {
            try {
                const response = await axiosInstance.post('/verifyemail', {
                    token
                });

                setMessage(response.data);
                setSuccess(true);

                setTimeout(() => {
                    navigate('/login');
                }, 3000);

            } catch (error) {
                setMessage(
                    typeof error.response?.data === 'string'
                        ? error.response.data
                        : 'Email verification failed.'
                );
            }
        };

        verifyEmail();
    }, [token, navigate]);

    return (
        <div className="flex flex-col justify-center items-center h-lvh">
            <h2 className="text-xl font-semibold">
                {message}
            </h2>

            {success && (
                <p className="mt-3">
                    Redirecting to login...
                </p>
            )}
        </div>
    );
};

export default VerifyEmail;
