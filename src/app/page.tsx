'use client';

import { useState } from 'react';

export default function Home() {
  const [counter, setCounter] = useState(0);
  const [numbers, setNumbers] = useState<number[]>([]);
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');

  const increment = () => {
    setCounter(prev => prev + 1);
  };
  

  const decrement = () => {
    setCounter(prev => Math.max(0, prev - 1));
  };

  const addToNumbers = () => {
    if (counter > 0) {
      setNumbers(prev => [...prev, counter]);
      setCounter(0);
    }
  };

  const toggleSort = () => {
    setSortOrder(prev => prev === 'asc' ? 'desc' : 'asc');
  };

  const deleteNumber = (indexToDelete: number) => {
    setNumbers(prev => prev.filter((_, index) => index !== indexToDelete));
  };

  const resetList = () => {
    setNumbers([]);
  };

  const sortedNumbers = [...numbers].sort((a, b) => {
    return sortOrder === 'asc' ? a - b : b - a;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
      <div className="max-w-md mx-auto">
        <h1 className="text-3xl font-bold text-center text-gray-800 mb-8">
          Counter & List App
        </h1>
        
        {/* Counter Section */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <h2 className="text-xl font-semibold text-gray-700 mb-4">Counter</h2>
          
          <div className="flex items-center justify-center mb-4">
            <button
              onClick={decrement}
              className="w-12 h-12 bg-white hover:bg-gray-50 text-blue-500 border-2 border-blue-500 rounded-full flex items-center justify-center text-xl font-bold transition-colors disabled:bg-gray-100 disabled:border-gray-300 disabled:text-gray-400 disabled:cursor-not-allowed"
              disabled={counter === 0}
            >
              -
            </button>
            
            <span className="mx-8 text-4xl font-bold text-gray-800 min-w-[80px] text-center">
              {counter}
            </span>
            
            <button
              onClick={increment}
              className="w-12 h-12 bg-white hover:bg-gray-50 text-blue-500 border-2 border-blue-500 rounded-full flex items-center justify-center text-xl font-bold transition-colors"
            >
              +
            </button>
          </div>
          
          <button
            onClick={addToNumbers}
            disabled={counter === 0}
            className="w-full bg-blue-500 hover:bg-blue-600 disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-semibold py-3 px-4 rounded-lg transition-colors"
          >
            Add to List
          </button>
        </div>

        {/* List Section */}
        <div className="bg-white rounded-lg shadow-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-gray-700">Numbers List</h2>
            <div className="flex gap-2">
              <button
                onClick={resetList}
                disabled={numbers.length === 0}
                className="bg-white hover:bg-red-50 disabled:bg-gray-100 disabled:cursor-not-allowed text-red-500 border-2 border-red-500 font-semibold py-2 px-3 rounded-lg transition-colors text-sm disabled:border-gray-300 disabled:text-gray-400"
              >
                Reset
              </button>
              <button
                onClick={toggleSort}
                className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-4 rounded-lg transition-colors"
              >
                Sort {sortOrder === 'asc' ? '↑' : '↓'}
              </button>
            </div>
          </div>
          
          {sortedNumbers.length === 0 ? (
            <p className="text-gray-500 text-center py-8">No numbers added yet. Use the counter above to add some!</p>
          ) : (
            <div className="space-y-2">
              {sortedNumbers.map((number, index) => (
                <div
                  key={index}
                  className="bg-gray-50 hover:bg-gray-100 p-3 rounded-lg transition-colors flex items-center justify-between"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-lg font-medium text-gray-700">
                      {number}
                    </span>
                    <span className="text-sm text-gray-500">
                      #{index + 1}
                    </span>
                  </div>
                  <button
                    onClick={() => deleteNumber(index)}
                    className="text-gray-400 hover:text-red-500 hover:bg-red-50 p-1 rounded transition-colors"
                    title="Delete item"
                  >
                    ✕
                  </button>
                </div>
              ))}
            </div>
          )}
          
          {sortedNumbers.length > 0 && (
            <div className="mt-4 p-3 bg-blue-50 rounded-lg">
              <p className="text-sm text-blue-700">
                Total numbers: {sortedNumbers.length}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
