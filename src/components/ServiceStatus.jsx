import React, { useState, useEffect } from 'react';

export default function ServiceStatus() {
  const [status, setStatus] = useState('');

  useEffect(() => {
    setStatus('open to work');
  }, []);

  const getStatusColorClass = () => {
    if (status === 'operational' || status === 'open to work') return '!text-green-500';
    if (status === 'downtime') return '!text-yellow-500';
    if (status === 'degraded') return '!text-red-500';
    return '';
  };

  const getStatusBgClass = () => {
    if (status === 'operational' || status === 'open to work') return 'bg-green-500';
    if (status === 'downtime') return 'bg-yellow-500';
    if (status === 'degraded') return 'bg-red-500';
    return '';
  };

  return (
    <div className="status p-4 rounded-xl flex flex-row items-center">
      <div className="status-icon w-[2rem] h-[2rem] rounded-3xl relative mr-4">
        <div className={`status-icon-inner absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 ${getStatusBgClass()} rounded-[inherit]`} />
        <div className={`status-icon-wave w-[inherit] h-[inherit] rounded-[inherit] ${getStatusBgClass()} animate-ping`} />
      </div>
      <p className={`status-text ${getStatusColorClass()}`}>
        Status: {status}
      </p>
    </div>
  );
}
