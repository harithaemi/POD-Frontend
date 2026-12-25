
import React, { useState } from 'react';
import { validatePOD } from '../utils/validate';
import { useNavigate } from 'react-router-dom';
import axiosInstance from '../utils/axios';

const Form = () => {
    const navigate = useNavigate();

    const user = JSON.parse(localStorage.getItem('user') || '{}');

    const [formData, setFormData] = useState({
        customerName: '',
        fromLocation: '',
        toLocation: '',
        deliveryDate: '',
        file: null
    });

    const [errors, setErrors] = useState({});
    const [message, setMessage] = useState('');
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        const { name, value, files } = e.target;

        setFormData({
            ...formData,
            [name]: name === 'file' ? files[0] : value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const validationErrors = validatePOD(formData);
        setErrors(validationErrors);
        setMessage('');

        if (Object.keys(validationErrors).length === 0) {
            try {
                setLoading(true);

                const podData = new FormData();

                podData.append('customerName', formData.customerName);
                podData.append('fromLocation', formData.fromLocation);
                podData.append('toLocation', formData.toLocation);
                podData.append('deliveryDate', formData.deliveryDate);
                podData.append('image', formData.file);

                const response = await axiosInstance.post('/pod/create', podData);

                setMessage(response.data);

                setFormData({
                    customerName: '',
                    fromLocation: '',
                    toLocation: '',
                    deliveryDate: '',
                    file: null
                });

                e.target.reset();

                setTimeout(() => {
                    navigate('/driverui');
                }, 1000);

            } catch (error) {
                console.log('POD submission error:', error.response?.data);

                setMessage(
                    typeof error.response?.data === 'string'
                        ? error.response.data
                        : 'Unable to submit POD'
                );

            } finally {
                setLoading(false);
            }
        }
    };

    return (
        <div className="flex justify-center items-center min-h-screen p-4">

            <div className="md:w-1/2 w-full relative flex flex-col bg-cyan-600/20 dark:bg-cyan-600/30 p-6 rounded-2xl">

                <button
                    type="button"
                    onClick={() => navigate('/driverui')}
                    className="absolute top-3 right-4 text-2xl font-bold text-gray-600 dark:text-white hover:text-red-600 cursor-pointer"
                >
                    &times;
                </button>

                <form onSubmit={handleSubmit} noValidate>

                    <div className="flex justify-center text-2xl mb-4">
                        <h1>POD</h1>
                    </div>

                    {message && (
                        <p className="text-center text-green-600 text-sm m-2">
                            {message}
                        </p>
                    )}

                    <div className="m-2 flex flex-col">
                        <label className="mx-2">Driver Name</label>
                        <input
                            type="text"
                            value={user.userName || ''}
                            readOnly
                            className="mx-2 p-2 bg-gray-200 dark:bg-gray-800 border-2 border-cyan-600 rounded-sm"
                        />
                    </div>

                    <div className="m-2 flex flex-col">
                        <label htmlFor="customerName" className="mx-2">
                            Customer Name
                        </label>
                        <input
                            id="customerName"
                            name="customerName"
                            type="text"
                            value={formData.customerName}
                            onChange={handleChange}
                            placeholder="Enter customer name..."
                            className="mx-2 p-2 bg-white dark:bg-black border-2 border-cyan-600 rounded-sm"
                        />
                        {errors.customerName && (
                            <p className="text-red-600 text-sm mx-2">{errors.customerName}</p>
                        )}
                    </div>

                    <div className="m-2 flex flex-col">
                        <label htmlFor="fromLocation" className="mx-2">
                            From Location
                        </label>
                        <input
                            id="fromLocation"
                            name="fromLocation"
                            type="text"
                            value={formData.fromLocation}
                            onChange={handleChange}
                            placeholder="Enter starting location..."
                            className="mx-2 p-2 bg-white dark:bg-black border-2 border-cyan-600 rounded-sm"
                        />
                        {errors.fromLocation && (
                            <p className="text-red-600 text-sm mx-2">{errors.fromLocation}</p>
                        )}
                    </div>

                    <div className="m-2 flex flex-col">
                        <label htmlFor="toLocation" className="mx-2">
                            To Location
                        </label>
                        <input
                            id="toLocation"
                            name="toLocation"
                            type="text"
                            value={formData.toLocation}
                            onChange={handleChange}
                            placeholder="Enter destination..."
                            className="mx-2 p-2 bg-white dark:bg-black border-2 border-cyan-600 rounded-sm"
                        />
                        {errors.toLocation && (
                            <p className="text-red-600 text-sm mx-2">{errors.toLocation}</p>
                        )}
                    </div>

                    <div className="m-2 flex flex-col">
                        <label htmlFor="deliveryDate" className="mx-2">
                            Date of Delivery
                        </label>
                        <input
                            id="deliveryDate"
                            name="deliveryDate"
                            type="date"
                            value={formData.deliveryDate}
                            onChange={handleChange}
                            className="mx-2 p-2 bg-white dark:bg-black border-2 border-cyan-600 rounded-sm"
                        />
                        {errors.deliveryDate && (
                            <p className="text-red-600 text-sm mx-2">{errors.deliveryDate}</p>
                        )}
                    </div>

                    <div className="m-2 flex flex-col">
                        <label htmlFor="file" className="mx-2">
                            Upload POD File
                        </label>
                        <input
                            id="file"
                            name="file"
                            type="file"
                            accept=".pdf,.jpg,.jpeg,.png"
                            onChange={handleChange}
                            className="mx-2 p-2 bg-white dark:bg-black border-2 border-cyan-600 rounded-sm"
                        />
                        {errors.file && (
                            <p className="text-red-600 text-sm mx-2">{errors.file}</p>
                        )}
                    </div>

                    <div className="flex justify-center mt-4">
                        <button
                            type="submit"
                            disabled={loading}
                            className="bg-orange-600 text-white m-2 p-2 px-6 rounded-xl hover:bg-amber-700 cursor-pointer disabled:opacity-50"
                        >
                            {loading ? 'Submitting...' : 'Submit POD'}
                        </button>
                    </div>

                </form>
            </div>
        </div>
    );
};

export default Form;
