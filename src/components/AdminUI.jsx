
import React, { useState, useEffect } from 'react';
import Card from './Card';
import axiosInstance from '../utils/axios';

const AdminUI = () => {

  const [podList, setPodList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');

  const [search, setSearch] = useState({
    driverName: '',
    customerName: '',
    status: ''
  });

  useEffect(() => {
    fetchPods();
  }, []);

  const fetchPods = async () => {
    try {
      const response = await axiosInstance.get('/pod/admin');
      setPodList(response.data);
    } catch (error) {
      setMessage(error.response?.data || 'Error fetching POD records');
    } finally {
      setLoading(false);
    }
  };

  const handleVerification = async (id, status) => {
    try {
      await axiosInstance.put(`/pod/${id}/status`, { status });

      setPodList(prev =>
        prev.map(pod =>
          pod._id === id
            ? { ...pod, status }
            : pod
        )
      );

    } catch (error) {
      setMessage(error.response?.data || 'Error updating POD status');
    }
  };

  const filteredPods = podList.filter((pod) => {

    const driverMatch = pod.driverName
      .toLowerCase()
      .includes(search.driverName.toLowerCase());

    const customerMatch = pod.customerName
      .toLowerCase()
      .includes(search.customerName.toLowerCase());

    const statusMatch = search.status === '' ||
      pod.status === search.status;

    return driverMatch && customerMatch && statusMatch;
  });

  return (
    <div className='min-h-screen p-3 md:p-6'>

      <div className='bg-cyan-600/10 dark:bg-cyan-600/20 p-4 md:p-6 rounded-xl my-26'>

        <h2 className='text-lg font-semibold mb-4'>
          Search POD Records
        </h2>

        <div className='grid grid-cols-1 md:grid-cols-3 gap-4'>

          <div className='flex flex-col gap-2'>
            <label>Driver Name</label>
            <input
              type='text'
              placeholder='Search driver...'
              value={search.driverName}
              onChange={(e) =>
                setSearch({
                  ...search,
                  driverName: e.target.value
                })
              }
              className='p-2 rounded-md border-2 border-cyan-600 bg-white dark:bg-black'
            />
          </div>

          <div className='flex flex-col gap-2'>
            <label>Customer Name</label>
            <input
              type='text'
              placeholder='Search customer...'
              value={search.customerName}
              onChange={(e) =>
                setSearch({
                  ...search,
                  customerName: e.target.value
                })
              }
              className='p-2 rounded-md border-2 border-cyan-600 bg-white dark:bg-black'
            />
          </div>

          <div className='flex flex-col gap-2'>
            <label>Verification Status</label>
            <select
              value={search.status}
              onChange={(e) =>
                setSearch({
                  ...search,
                  status: e.target.value
                })
              }
              className='p-2 rounded-md border-2 border-cyan-600 bg-white dark:bg-black'
            >
              <option value=''>All Status</option>
              <option value='pending'>Pending</option>
              <option value='verified'>Verified</option>
              <option value='rejected'>Rejected</option>
            </select>
          </div>

        </div>

        <div className='flex justify-end mt-4'>
          <button
            onClick={() => setSearch({
              driverName: '',
              customerName: '',
              status: ''
            })}
            className='bg-orange-600 text-white px-4 py-2 rounded-md hover:bg-orange-700 cursor-pointer'
          >
            Clear Filters
          </button>
        </div>

      </div>

      <div className='bg-cyan-600/10 dark:bg-cyan-600/20 p-3 md:p-4 rounded-xl'>

        <div className='flex justify-between items-center mb-4'>
          <h2 className='text-lg font-semibold'>
            POD Records
          </h2>

          <span className='text-sm text-gray-500'>
            Total: {filteredPods.length}
          </span>
        </div>

        {loading ? (
          <p className='text-center p-6'>Loading POD records...</p>
        ) : message ? (
          <p className='text-center p-6 text-red-600'>{message}</p>
        ) : filteredPods.length > 0 ? (
          <div className='flex flex-col gap-3'>
            {filteredPods.map((pod, index) => (
              <Card
                key={pod._id}
                pod={pod}
                index={index}
                isAdmin={true}
                onVerify={handleVerification}
              />
            ))}
          </div>
        ) : (
          <p className='text-center p-6 text-gray-500'>
            No POD records found.
          </p>
        )}

      </div>

    </div>
  );
};

export default AdminUI;
