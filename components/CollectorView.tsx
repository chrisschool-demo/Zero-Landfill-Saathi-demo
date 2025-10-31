
import React, { useState, useEffect } from 'react';
import { Complaint } from '../types';
import { DUMMY_COMPLAINTS } from '../constants';
import { MapPinIcon } from './icons/MapPinIcon';

const ComplaintCard: React.FC<{ complaint: Complaint; onResolve: (id: string) => void }> = ({ complaint, onResolve }) => {
  return (
    <div className={`p-4 rounded-lg shadow-md border-l-4 ${complaint.status === 'Pending' ? 'border-red-500 bg-red-50' : 'border-green-500 bg-green-50'}`}>
      <div className="flex justify-between items-start">
        <div>
          <p className="font-bold text-gray-800">{complaint.location.name}</p>
          <p className="text-sm text-gray-600">{complaint.description}</p>
          <p className="text-xs text-gray-500 mt-1">{new Date(complaint.timestamp).toLocaleString()}</p>
        </div>
        {complaint.status === 'Pending' && (
          <button
            onClick={() => onResolve(complaint.id)}
            className="bg-brand-green text-white text-sm px-3 py-1 rounded-md hover:bg-green-700 transition-colors"
          >
            Resolve
          </button>
        )}
      </div>
    </div>
  );
};

const CollectorView: React.FC = () => {
  const [complaints, setComplaints] = useState<Complaint[]>(DUMMY_COMPLAINTS);
  const [userLocation, setUserLocation] = useState<string>('Fetching location...');

  useEffect(() => {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        setUserLocation(`Lat: ${latitude.toFixed(4)}, Lon: ${longitude.toFixed(4)}`);
      },
      () => {
        setUserLocation('Geolocation not available.');
      }
    );
  }, []);

  const handleResolveComplaint = (id: string) => {
    setComplaints(prevComplaints =>
      prevComplaints.map(c =>
        c.id === id ? { ...c, status: 'Resolved' } : c
      )
    );
  };

  const pendingComplaints = complaints.filter(c => c.status === 'Pending');
  const resolvedComplaints = complaints.filter(c => c.status === 'Resolved');

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Route and Map Section */}
      <div className="bg-white p-6 rounded-lg shadow-lg">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Today's Optimized Route</h2>
        <p className="text-gray-600 mb-4">Follow the route for maximum efficiency. Your current location: <span className="font-semibold text-brand-blue">{userLocation}</span></p>
        <div className="relative bg-gray-200 rounded-lg overflow-hidden aspect-video">
          <img src="https://picsum.photos/seed/map/800/450" alt="Map of collection route" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black bg-opacity-20"></div>
          {/* Mock route pins */}
          <MapPinIcon className="absolute w-8 h-8 text-blue-500" style={{ top: '20%', left: '30%' }} />
          <MapPinIcon className="absolute w-8 h-8 text-blue-500" style={{ top: '40%', left: '50%' }} />
          <MapPinIcon className="absolute w-8 h-8 text-blue-500" style={{ top: '65%', left: '25%' }} />
          {/* Mock complaint pins */}
          <div className="absolute w-5 h-5 bg-red-600 rounded-full border-2 border-white" style={{ top: '35%', left: '65%' }} title="Overflowing bin"></div>
          <div className="absolute w-5 h-5 bg-red-600 rounded-full border-2 border-white" style={{ top: '70%', left: '70%' }} title="Garbage pile"></div>
        </div>
      </div>

      {/* Issue Reporter Section */}
      <div className="bg-white p-6 rounded-lg shadow-lg">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Real-Time Issue Reporter</h2>
        <div className="space-y-4 max-h-[60vh] overflow-y-auto pr-2">
            <h3 className="font-semibold text-red-700">Pending Issues ({pendingComplaints.length})</h3>
            {pendingComplaints.length > 0 ? (
                 pendingComplaints.map(c => <ComplaintCard key={c.id} complaint={c} onResolve={handleResolveComplaint} />)
            ) : <p className="text-gray-500">No pending issues. Great job!</p>}
           
            <h3 className="font-semibold text-green-700 mt-6 pt-4 border-t">Resolved Issues ({resolvedComplaints.length})</h3>
            {resolvedComplaints.map(c => <ComplaintCard key={c.id} complaint={c} onResolve={handleResolveComplaint} />)}
        </div>
      </div>
    </div>
  );
};

export default CollectorView;
