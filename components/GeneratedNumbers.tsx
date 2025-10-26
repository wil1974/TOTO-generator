
import React from 'react';

interface GeneratedNumbersProps {
    numbers: number[];
    isLoading: boolean;
}

const GeneratedNumbers: React.FC<GeneratedNumbersProps> = ({ numbers, isLoading }) => {
    if (!isLoading && numbers.length === 0) {
        return null;
    }

    return (
        <div className="mt-10">
            <h2 className="text-2xl font-semibold mb-6 text-center text-white">Your Weighted Numbers</h2>
            <div className="flex justify-center items-center flex-wrap gap-3 sm:gap-4 h-24">
                {isLoading && (
                    <div className="flex justify-center items-center space-x-2">
                        {[...Array(6)].map((_, i) => (
                            <div key={i} className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-gray-700 animate-pulse" style={{ animationDelay: `${i * 100}ms` }}></div>
                        ))}
                    </div>
                )}
                {!isLoading && numbers.map((num, index) => (
                    <div
                        key={num}
                        className="flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-full shadow-lg text-gray-900 text-3xl sm:text-4xl font-bold animate-pop-in"
                        style={{ animationDelay: `${index * 100}ms` }}
                    >
                        {num}
                    </div>
                ))}
            </div>
             <style>{`
                @keyframes pop-in {
                    0% {
                        opacity: 0;
                        transform: scale(0.5);
                    }
                    100% {
                        opacity: 1;
                        transform: scale(1);
                    }
                }
                .animate-pop-in {
                    animation: pop-in 0.5s ease-out forwards;
                }
            `}</style>
        </div>
    );
};

export default GeneratedNumbers;
