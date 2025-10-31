
import React, { useState, useCallback, useRef } from 'react';
import { getSegregationInfo, fileToBase64 } from '../services/geminiService';
import { SegregationInfo, WasteCategory, Badge } from '../types';
import { CameraIcon } from './icons/CameraIcon';
import { BADGES } from '../constants';
import Leaderboard from './Leaderboard';
import { LeafIcon } from './icons/LeafIcon';
import { TrophyIcon } from './icons/TrophyIcon';

const getCategoryColorClasses = (category: WasteCategory) => {
    switch (category) {
        case WasteCategory.Wet: return 'bg-green-100 text-green-800 border-green-400';
        case WasteCategory.Dry: return 'bg-blue-100 text-blue-800 border-blue-400';
        case WasteCategory.EWaste: return 'bg-gray-200 text-gray-800 border-gray-400';
        case WasteCategory.Hazardous: return 'bg-red-100 text-red-800 border-red-400';
        default: return 'bg-gray-100 text-gray-800 border-gray-400';
    }
};

const getBinColorSvg = (binColor: string) => {
    const colorMap: { [key: string]: string } = {
        'Green': '#16a34a',
        'Blue': '#2563eb',
        'Black': '#111827',
        'Red': '#dc2626'
    };
    return (
        <svg viewBox="0 0 100 120" className="w-16 h-20">
            <path d="M10 20 H 90 L 80 110 H 20 Z" fill={colorMap[binColor] || '#9ca3af'} stroke="#374151" strokeWidth="2"/>
            <path d="M0 20 H 100 V 10 H 0 Z" fill="#4b5563"/>
            <path d="M30 10 V 0 H 70 V 10" fill="#4b5563"/>
        </svg>
    )
}

const ResultCard: React.FC<{ info: SegregationInfo }> = ({ info }) => {
    const colorClasses = getCategoryColorClasses(info.category);
    return (
        <div className={`mt-6 border-l-4 ${colorClasses} p-4 rounded-r-lg shadow-md animate-fade-in`}>
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                <div className="flex-shrink-0">
                    {getBinColorSvg(info.binColor)}
                </div>
                <div className="flex-1">
                    <h3 className="text-xl font-bold capitalize">{info.itemName}</h3>
                    <p className={`font-semibold ${colorClasses.split(' ')[1]}`}>{info.category} Waste ({info.binColor} Bin)</p>
                    <p className="mt-2 text-gray-700">{info.instructions}</p>
                    {info.notes && <p className="mt-1 text-sm text-gray-600 italic">Note: {info.notes}</p>}
                </div>
            </div>
        </div>
    );
};

const CitizenView: React.FC<{ userPoints: number; addPoints: (amount: number) => void; }> = ({ userPoints, addPoints }) => {
    const [itemName, setItemName] = useState('');
    const [imageFile, setImageFile] = useState<File | null>(null);
    const [imagePreview, setImagePreview] = useState<string | null>(null);
    const [segregationInfo, setSegregationInfo] = useState<SegregationInfo | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [activeTab, setActiveTab] = useState<'search' | 'leaderboard'>('search');
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleImageSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            setItemName('');
            setImageFile(file);
            setImagePreview(URL.createObjectURL(file));
        }
    };

    const clearImage = () => {
        setImageFile(null);
        if (imagePreview) URL.revokeObjectURL(imagePreview);
        setImagePreview(null);
        if(fileInputRef.current) fileInputRef.current.value = "";
    }

    const handleSearch = useCallback(async (event: React.FormEvent) => {
        event.preventDefault();
        if (!itemName.trim() && !imageFile) return;

        setIsLoading(true);
        setError(null);
        setSegregationInfo(null);

        try {
            let result = null;
            if (imageFile) {
                const base64 = await fileToBase64(imageFile);
                result = await getSegregationInfo({ image: { base64, mimeType: imageFile.type }});
            } else {
                result = await getSegregationInfo({ text: itemName });
            }

            if (result) {
                setSegregationInfo(result);
                addPoints(10); // Award points for successful search
            } else {
                setError('Could not get segregation information. Please try again.');
            }
        } catch (e) {
            setError('An unexpected error occurred.');
            console.error(e);
        } finally {
            setIsLoading(false);
            setItemName('');
            clearImage();
        }
    }, [itemName, imageFile, addPoints]);

    const earnedBadges = BADGES.filter(badge => userPoints >= badge.pointsRequired);

    return (
        <div className="bg-white p-4 sm:p-6 rounded-lg shadow-lg">
            {/* User stats and tabs */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b pb-4 mb-4">
                <div className='mb-4 sm:mb-0'>
                    <div className="flex items-center space-x-2">
                        <span className="font-bold text-brand-green text-2xl">{userPoints.toLocaleString()}</span>
                        <span className="text-gray-600">Green Points</span>
                    </div>
                    <div className="flex items-center space-x-1 mt-1" title={earnedBadges.map(b => b.name).join(', ')}>
                        {earnedBadges.length > 0 ? earnedBadges.map(badge => (
                            <badge.icon key={badge.name} className="h-6 w-6 text-yellow-500" />
                        )) : <span className="text-sm text-gray-500">Earn your first badge!</span>}
                    </div>
                </div>
                <div className="flex bg-gray-100 p-1 rounded-lg">
                    <button onClick={() => setActiveTab('search')} className={`px-4 py-1.5 text-sm font-semibold rounded-md ${activeTab === 'search' ? 'bg-white text-brand-blue shadow' : 'text-gray-600'}`}>Search</button>
                    <button onClick={() => setActiveTab('leaderboard')} className={`px-4 py-1.5 text-sm font-semibold rounded-md ${activeTab === 'leaderboard' ? 'bg-white text-brand-blue shadow' : 'text-gray-600'}`}>Leaderboard</button>
                </div>
            </div>

            {activeTab === 'search' ? (
                 <div>
                    <h2 className="text-2xl font-bold text-gray-800 mb-1">"What Goes Where?"</h2>
                    <p className="text-gray-600 mb-4">Get instant sorting advice. Type an item or snap a photo.</p>
                    <form onSubmit={handleSearch} className="flex flex-col gap-2">
                        <div className="flex flex-col sm:flex-row gap-2">
                            <input
                                type="text"
                                value={itemName}
                                onChange={(e) => { setItemName(e.target.value); if(imagePreview) clearImage(); }}
                                placeholder="e.g., Plastic bottle, Used battery..."
                                className="flex-grow px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-brand-blue"
                                disabled={isLoading}
                            />
                            <input type="file" ref={fileInputRef} onChange={handleImageSelect} accept="image/*" capture="environment" className="hidden" />
                            <button type="button" onClick={() => fileInputRef.current?.click()} className="bg-brand-orange text-white px-4 py-2 rounded-md font-semibold hover:bg-orange-600 disabled:bg-gray-400 transition-colors flex items-center justify-center gap-2" disabled={isLoading}>
                                <CameraIcon className="h-5 w-5" />
                                <span>Photo</span>
                            </button>
                            <button type="submit" className="bg-brand-green text-white px-6 py-2 rounded-md font-semibold hover:bg-green-700 disabled:bg-gray-400 transition-colors" disabled={isLoading || (!itemName.trim() && !imageFile)}>
                                {isLoading ? 'Searching...' : 'Search'}
                            </button>
                        </div>
                        {imagePreview && (
                            <div className="relative w-32 h-32 mt-2">
                                <img src={imagePreview} alt="Selected item" className="w-full h-full object-cover rounded-md" />
                                <button type="button" onClick={clearImage} className="absolute -top-2 -right-2 bg-red-600 text-white rounded-full h-6 w-6 flex items-center justify-center text-xs font-bold">&times;</button>
                            </div>
                        )}
                    </form>
                    {isLoading && (
                        <div className="mt-6 text-center text-gray-600">
                            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-brand-green mx-auto"></div>
                            <p>{imageFile ? 'Analyzing image...' : 'Asking the expert...'}</p>
                        </div>
                    )}
                    {error && <p className="mt-6 text-center text-red-600">{error}</p>}
                    {segregationInfo && <ResultCard info={segregationInfo} />}
                </div>
            ) : (
                <Leaderboard currentUserPoints={userPoints} />
            )}
        </div>
    );
};

export default CitizenView;