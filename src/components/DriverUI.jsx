
import React, { useState, useEffect } from 'react';
import Card from './Card';
import { Link } from 'react-router-dom';
import axiosInstance from '../utils/axios';

const DriverUI = () => {
    const [podList, setPodList] = useState([]);
    const [loading, setLoading] = useState(true);
    const [message, setMessage] = useState('');

    useEffect(() => {
        fetchPods();
    }, []);

    const fetchPods = async () => {
        try {
            const response = await axiosInstance.get('/pod/driver');
            setPodList(response.data);
        } catch (error) {
            setMessage(error.response?.data || 'Error fetching POD records');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className='flex flex-col min-h-screen p-2 md:p-4'>

            <div className='flex justify-center'>
                <Link
                    to="/driverui/create-pod"
                    className="bg-orange-600 rounded-md text-white p-3 mt-26 m-4 hover:bg-orange-700"
                >
                    + Create POD
                </Link>
            </div>

            <div className='bg-cyan-600/10 dark:bg-cyan-600/20 rounded-md p-2 md:p-4'>

                <div className="hidden lg:grid grid-cols-10 bg-white text-cyan-950 dark:text-white dark:bg-black rounded-md p-4 gap-2 font-semibold text-sm">
                    <div>Sl.No</div>
                    <div>Driver</div>
                    <div>Customer</div>
                    <div>From</div>
                    <div>To</div>
                    <div>Date</div>
                    <div>Time</div>
                    <div>POD</div>
                    <div>Verification</div>
                </div>

                {loading ? (
                    <p className="text-center p-4">Loading POD records...</p>
                ) : message ? (
                    <p className="text-center text-red-500 p-4">{message}</p>
                ) : podList.length === 0 ? (
                    <p className="text-center p-4">No POD records found. Create your first POD.</p>
                ) : (
                    <div className='flex flex-col gap-3 mt-2'>
                        {podList.map((pod, index) => (
                            <Card
                                key={pod._id}
                                pod={pod}
                                index={index}
                                isAdmin={false}
                            />
                        ))}
                    </div>
                )}

            </div>
        </div>
    );
};

export default DriverUI;
