// 📄 src/components/RatingBreakdown.tsx

import React from 'react';
import { calculateRatingBreakdown } from '../utils/ratingUtils';

interface RatingBreakdownProps {
    rate: number;
    count: number;
}

const RatingBreakdown: React.FC<RatingBreakdownProps> = ({ rate, count }) => {
    const breakdown = calculateRatingBreakdown(rate, count);

    return (
        <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm">
            <div className="flex items-center gap-4 mb-6">
                <div className="text-5xl font-black text-slate-800">{rate.toFixed(1)}</div>
                <div>
                    <div className="flex text-amber-400 mb-1">
                        {[...Array(5)].map((_, i) => (
                            <svg
                                key={i}
                                className={`w-5 h-5 ${i < Math.round(rate) ? 'fill-current' : 'text-slate-200 fill-current'}`}
                                viewBox="0 0 20 20"
                            >
                                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                            </svg>
                        ))}
                    </div>
                    <p className="text-slate-500 text-sm font-medium">{count} verified ratings</p>
                </div>
            </div>

            <div className="space-y-3">
                {breakdown.map((item) => (
                    <div key={item.stars} className="flex items-center gap-4">
                        <span className="text-sm font-bold text-slate-600 w-12">{item.stars} stars</span>
                        <div className="flex-1 h-2.5 bg-slate-100 rounded-full overflow-hidden">
                            <div
                                className="h-full bg-amber-400 rounded-full transition-all duration-1000 ease-out"
                                style={{ width: `${item.percentage}%` }}
                            />
                        </div>
                        <span className="text-sm text-slate-400 w-10 text-right">{item.percentage.toFixed(0)}%</span>
                    </div>
                ))}
            </div>

            <div className="mt-6 pt-6 border-t border-slate-50">
                <button className="text-indigo-600 font-bold text-sm hover:underline">
                    Write a review
                </button>
            </div>
        </div>
    );
};

export default RatingBreakdown;
