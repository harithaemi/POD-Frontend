
import React from 'react';

const Card = ({ pod, index, isAdmin, onVerify }) => {

  const details = [
    { label: 'Driver', value: pod.driverName },
    { label: 'Customer', value: pod.customerName },
    { label: 'From', value: pod.fromLocation },
    { label: 'To', value: pod.toLocation },
    {
      label: 'Delivery Date',
      value: new Date(pod.deliveryDate).toLocaleDateString('en-GB')
    },
    {
      label: 'Time',
      value: new Date(pod.deliveryTime).toLocaleTimeString('en-IN', {
        hour: '2-digit',
        minute: '2-digit'
      })
    }
  ];

  return (
    <div className="bg-white dark:bg-black text-cyan-950 dark:text-white rounded-md shadow-md p-4">

      <div className="lg:hidden">

        <div className="flex justify-between items-center mb-3 border-b border-cyan-600/30 pb-2">
          <h2 className="font-semibold text-lg">
            POD #{index + 1}
          </h2>

          <span className="text-xs text-gray-500">
            ID: {pod._id}
          </span>
        </div>

        <div className="grid grid-cols-2 gap-4">

          {details.map((item) => (
            <div key={item.label} className="min-w-0">
              <p className="text-gray-500 text-xs mb-1">
                {item.label}
              </p>
              <p className="font-medium text-sm wrap-break-word">
                {item.value}
              </p>
            </div>
          ))}

          <div>
            <p className="text-gray-500 text-xs mb-1">Invoice</p>
            {pod.invoiceImage ? (
              <a
                href={pod.invoiceImage}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 underline text-sm"
              >
                View Invoice
              </a>
            ) : (
              <span className="text-sm text-gray-500">No file</span>
            )}
          </div>

          <div>
            <p className="text-gray-500 text-xs mb-1">Verification</p>
            <Verification
              pod={pod}
              isAdmin={isAdmin}
              onVerify={onVerify}
            />
          </div>

        </div>
      </div>

      <div className="hidden lg:grid grid-cols-10 gap-2 items-center text-sm">

        <div>{index + 1}</div>
        <div className="wrap-break-word">{pod.driverName}</div>
        <div className="wrap-break-word">{pod.customerName}</div>
        <div className="wrap-break-word">{pod.fromLocation}</div>
        <div className="wrap-break-word">{pod.toLocation}</div>
        <div>{details[4].value}</div>
        <div>{details[5].value}</div>

        <div>
          {pod.invoiceImage ? (
            <a
              href={pod.invoiceImage}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 underline text-sm"
            >
              View Invoice
            </a>
          ) : 'No file'}
        </div>

        <div>
          <Verification
            pod={pod}
            isAdmin={isAdmin}
            onVerify={onVerify}
          />
        </div>

      </div>

    </div>
  );
};

const Verification = ({ pod, isAdmin, onVerify }) => {

  if (isAdmin && pod.status === 'pending') {
    return (
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => onVerify(pod._id, 'verified')}
          className="bg-green-600 rounded-md text-white px-3 py-1 hover:bg-green-700 cursor-pointer text-xs"
        >
          Verify
        </button>

        <button
          onClick={() => onVerify(pod._id, 'rejected')}
          className="bg-red-600 rounded-md text-white px-3 py-1 hover:bg-red-700 cursor-pointer text-xs"
        >
          Reject
        </button>
      </div>
    );
  }

  return (
    <span className={`rounded-md text-white px-3 py-1 text-xs ${
      pod.status === 'verified'
        ? 'bg-green-600'
        : pod.status === 'rejected'
        ? 'bg-red-600'
        : 'bg-yellow-600'
    }`}>
      {pod.status}
    </span>
  );
};

export default Card;
