import React from 'react';

export default function FeaturesPage() {
  return (
    <div className="bg-gray-50 min-h-screen py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-extrabold text-gray-900 sm:text-5xl">
            Powerful Features
          </h1>
          <p className="mt-4 text-xl text-gray-600 max-w-2xl mx-auto">
            Everything you need to build, launch, and scale your product seamlessly.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Feature 1 */}
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition">
            <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center text-2xl font-bold mb-6">
              🚀
            </div>
            <h2 className="text-xl font-semibold text-gray-900 mb-2">Fast Performance</h2>
            <p className="text-gray-600">
              Optimized for extreme speed and minimal latency to deliver the best user experience.
            </p>
          </div>

          {/* Feature 2 */}
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition">
            <div className="w-12 h-12 bg-indigo-100 text-indigo-600 rounded-xl flex items-center justify-center text-2xl font-bold mb-6">
              🔒
            </div>
            <h2 className="text-xl font-semibold text-gray-900 mb-2">Bank-Grade Security</h2>
            <p className="text-gray-600">
              End-to-end encryption ensuring your data stays safe and compliant at all times.
            </p>
          </div>

          {/* Feature 3 */}
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition">
            <div className="w-12 h-12 bg-green-100 text-green-600 rounded-xl flex items-center justify-center text-2xl font-bold mb-6">
              📊
            </div>
            <h2 className="text-xl font-semibold text-gray-900 mb-2">Smart Analytics</h2>
            <p className="text-gray-600">
              Real-time insights and customizable dashboards to track your growth effortlessly.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}