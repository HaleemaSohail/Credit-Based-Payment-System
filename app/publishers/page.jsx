import React from 'react';

export default function PublishersPage() {
  return (
    <div className="bg-white min-h-screen py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-extrabold text-gray-900 sm:text-5xl">
            Our Publishers & Partners
          </h1>
          <p className="mt-4 text-xl text-gray-600 max-w-2xl mx-auto">
            Trusted by top creators, media houses, and digital publishers worldwide.
          </p>
        </div>

        {/* Publisher Reviews */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          <div className="p-8 bg-gray-50 rounded-2xl border border-gray-100 shadow-sm">
            <p className="text-gray-700 text-lg italic mb-6">
              "This platform completely transformed how we publish content. The automation features saved our editorial team over 15 hours every week!"
            </p>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-blue-600 text-white font-bold flex items-center justify-center">
                AH
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">Ali Hassan</h3>
                <p className="text-sm text-gray-500">Editor-in-Chief, TechWeekly</p>
              </div>
            </div>
          </div>

          <div className="p-8 bg-gray-50 rounded-2xl border border-gray-100 shadow-sm">
            <p className="text-gray-700 text-lg italic mb-6">
              "The integration was seamless. Our reach increased by 40% within the first month of switching over."
            </p>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-indigo-600 text-white font-bold flex items-center justify-center">
                SK
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">Sara Khan</h3>
                <p className="text-sm text-gray-500">Founder, Digital Pulse Media</p>
              </div>
            </div>
          </div>
        </div>

        {/* Publisher Brands */}
        <div className="border-t border-gray-200 pt-12">
          <p className="text-center text-sm font-semibold text-gray-400 uppercase tracking-wider mb-8">
            Featured in leading publications
          </p>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-60 font-bold text-xl text-gray-600">
            <span>TECH CRUNCH</span>
            <span>FORBES</span>
            <span>WIRED</span>
            <span>THE VERGE</span>
          </div>
        </div>
      </div>
    </div>
  );
}