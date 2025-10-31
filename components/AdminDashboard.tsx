
import React from 'react';
import { ADMIN_KPI_DATA, DIVERSION_TREND_DATA } from '../constants';

const KpiCard: React.FC<{ title: string; value: string; description: string; }> = ({ title, value, description }) => (
    <div className="bg-white p-6 rounded-lg shadow-md">
        <h3 className="text-gray-500 text-sm font-medium">{title}</h3>
        <p className="text-3xl font-bold text-brand-blue mt-2">{value}</p>
        <p className="text-gray-500 text-xs mt-1">{description}</p>
    </div>
);

const TrendChart: React.FC<{ data: { name: string; rate: number }[] }> = ({ data }) => {
    const maxRate = Math.max(...data.map(d => d.rate), 0) || 100;

    return (
        <div className="h-[250px] p-4 border-l border-b border-gray-200">
            <div className="flex justify-between items-end h-full space-x-2">
                {data.map(item => (
                    <div key={item.name} className="flex-1 flex flex-col items-center justify-end h-full" title={`${item.name}: ${item.rate}%`}>
                        <div
                            className="w-3/4 bg-brand-green hover:bg-green-700 transition-all duration-300 ease-in-out"
                            style={{ height: `${(item.rate / maxRate) * 100}%` }}
                        >
                        </div>
                        <span className="text-xs text-gray-500 mt-2">{item.name}</span>
                    </div>
                ))}
            </div>
        </div>
    );
};


const AdminDashboard: React.FC = () => {
    return (
        <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <KpiCard 
                    title="Waste Diversion Rate" 
                    value={`${ADMIN_KPI_DATA.wasteDiversionRate}%`} 
                    description="Percentage of waste diverted from landfills"
                />
                <KpiCard 
                    title="Avg. Complaint Resolution" 
                    value={`${ADMIN_KPI_DATA.complaintResolutionTime} hrs`}
                    description="Average time to resolve citizen complaints"
                />
                <KpiCard 
                    title="Active Complaint Hotspots" 
                    value={`${ADMIN_KPI_DATA.activeComplaints}`}
                    description="Live unresolved issues needing attention"
                />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
                <div className="lg:col-span-3 bg-white p-6 rounded-lg shadow-lg">
                    <h3 className="text-xl font-bold text-gray-700 mb-4">Waste Diversion Trend (YTD)</h3>
                    <TrendChart data={DIVERSION_TREND_DATA} />
                </div>
                <div className="lg:col-span-2 bg-white p-6 rounded-lg shadow-lg">
                    <h3 className="text-xl font-bold text-gray-700 mb-4">Complaint Hotspot Map</h3>
                    <div className="relative bg-gray-200 rounded-lg overflow-hidden aspect-square">
                      <img src="https://picsum.photos/seed/heatmap/600/600" alt="Map of complaint hotspots" className="w-full h-full object-cover" />
                      <div className="absolute inset-0 bg-black bg-opacity-10"></div>
                      {/* Mock hotspots */}
                      <div className="absolute w-8 h-8 bg-red-500/50 rounded-full" style={{ top: '33%', left: '63%' }}></div>
                      <div className="absolute w-5 h-5 bg-red-600 rounded-full border-2 border-white" style={{ top: '35%', left: '65%' }} title="Overflowing bin hotspot"></div>
                      
                      <div className="absolute w-12 h-12 bg-red-500/50 rounded-full" style={{ top: '65%', left: '65%' }}></div>
                      <div className="absolute w-5 h-5 bg-red-600 rounded-full border-2 border-white" style={{ top: '70%', left: '70%' }} title="Frequent garbage pile hotspot"></div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;