
import React from 'react';
import { RECYCLER_DATA } from '../constants';
import { RecycleIcon } from './icons/RecycleIcon';

const RecyclerDashboard: React.FC = () => {
    const { swachhCredits, recentTransactions } = RECYCLER_DATA;

    return (
        <div className="bg-white p-6 rounded-lg shadow-lg">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Recycler's Dashboard (Swachh Credits)</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                
                {/* Total Credits Card */}
                <div className="col-span-1 md:col-span-1 bg-brand-green text-white p-6 rounded-lg shadow-md flex flex-col justify-center items-center">
                    <h3 className="text-lg font-semibold text-green-100">Total Swachh Credits</h3>
                    <div className="flex items-baseline space-x-2 mt-2">
                        <RecycleIcon className="h-10 w-10" />
                        <p className="text-5xl font-bold">{swachhCredits.toLocaleString()}</p>
                    </div>
                    <p className="text-sm text-green-200 mt-2">Driving the Circular Economy</p>
                </div>

                {/* Recent Transactions Card */}
                <div className="col-span-1 md:col-span-2 bg-gray-50 p-6 rounded-lg shadow-inner">
                    <h3 className="text-xl font-bold text-gray-700 mb-4">Recent Transactions</h3>
                    <div className="space-y-3">
                        {recentTransactions.map(tx => (
                            <div key={tx.id} className="flex justify-between items-center p-3 bg-white rounded-md border">
                                <div>
                                    <p className="font-semibold text-gray-800">{tx.type}</p>
                                    <p className="text-sm text-gray-500">{tx.date}</p>
                                </div>
                                <p className="font-bold text-green-600 text-lg">+{tx.credits} SC</p>
                            </div>
                        ))}
                    </div>
                </div>

            </div>
            <div className="mt-6 p-4 bg-blue-50 border-l-4 border-brand-blue rounded-r-lg">
                <h4 className="font-bold text-blue-800">How Swachh Credits Work</h4>
                <p className="text-sm text-blue-700 mt-1">This system incentivizes citizens and collectors to bring segregated, high-quality recyclables to registered dealers like you. More credits mean a more efficient and formalized supply chain, directly contributing to a cleaner India.</p>
            </div>
        </div>
    );
};

export default RecyclerDashboard;
