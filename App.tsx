
import React, { useState, useEffect, useCallback } from 'react';
import { FrequencyData } from './types';
import { calculateFrequency, generateMockData, generateWeightedNumbers } from './services/totoService';
import FrequencyChart from './components/FrequencyChart';
import GeneratedNumbers from './components/GeneratedNumbers';

const App: React.FC = () => {
  const [frequencyData, setFrequencyData] = useState<FrequencyData[]>([]);
  const [generatedNumbers, setGeneratedNumbers] = useState<number[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  useEffect(() => {
    const mockData = generateMockData(500); // Generate 500 historical draws
    const data = calculateFrequency(mockData);
    setFrequencyData(data);
  }, []);

  const handleGenerateClick = useCallback(() => {
    setIsLoading(true);
    setGeneratedNumbers([]);
    setTimeout(() => {
      const numbers = generateWeightedNumbers(frequencyData);
      setGeneratedNumbers(numbers);
      setIsLoading(false);
    }, 500); // Simulate generation time
  }, [frequencyData]);

  return (
    <div className="min-h-screen bg-gray-900 text-gray-200 font-sans p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        <header className="text-center mb-8">
          <h1 className="text-4xl sm:text-5xl font-bold text-cyan-400 tracking-tight">
            TOTO Frequency & Weighted Pick
          </h1>
          <p className="mt-4 text-lg text-gray-400 max-w-3xl mx-auto">
            Visualize the historical frequency of TOTO numbers (1-49). "Hot" numbers (drawn more often) appear taller and warmer in color. Then, generate a unique set of 6 numbers with a higher probability of picking these "hot" numbers.
          </p>
        </header>

        <main>
          <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl shadow-2xl shadow-cyan-500/10 p-4 sm:p-6 mb-8">
            <h2 className="text-2xl font-semibold mb-4 text-white text-center">Number Frequency (1-49)</h2>
            <div className="w-full h-80 sm:h-96">
                <FrequencyChart data={frequencyData} />
            </div>
          </div>

          <div className="text-center">
            <button
              onClick={handleGenerateClick}
              disabled={isLoading}
              className="bg-cyan-500 hover:bg-cyan-400 disabled:bg-cyan-700 disabled:cursor-not-allowed text-gray-900 font-bold py-3 px-8 rounded-full text-xl transition-all duration-300 ease-in-out shadow-lg shadow-cyan-500/30 hover:shadow-xl hover:shadow-cyan-400/40 transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-cyan-300"
            >
              {isLoading ? 'Generating...' : 'Get Weighted Pick'}
            </button>
          </div>

          <GeneratedNumbers numbers={generatedNumbers} isLoading={isLoading} />

        </main>
         <footer className="text-center mt-12 text-gray-500 text-sm">
            <p>Disclaimer: This tool is for entertainment purposes only and does not guarantee winning.</p>
            <p>All data is synthetically generated for demonstration.</p>
        </footer>
      </div>
    </div>
  );
};

export default App;
