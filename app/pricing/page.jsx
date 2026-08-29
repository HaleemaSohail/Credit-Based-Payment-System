import React from 'react';

export default function PricingPage() {
  return (
    <div className="bg-gray-50 min-h-screen py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-extrabold text-gray-900 sm:text-5xl">
            Simple, Transparent Pricing
          </h1>
          <p className="mt-4 text-xl text-gray-600 max-w-2xl mx-auto">
            Choose the plan that best fits your business needs. No hidden fees.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {/* Starter Plan */}
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-200 flex flex-col justify-between">
            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-2">Starter</h2>
              <p className="text-gray-500 text-sm mb-6">Perfect for individuals and small projects.</p>
              <div className="mb-6">
                <span className="text-4xl font-extrabold text-gray-900">$19</span>
                <span className="text-gray-500"> / month</span>
              </div>
              <ul className="space-y-3 mb-8 text-sm text-gray-600">
                <li className="flex items-center gap-2">✓ Up to 5 projects</li>
                <li className="flex items-center gap-2">✓ Basic analytics</li>
                <li className="flex items-center gap-2">✓ Email support</li>
              </ul>
            </div>
            <button className="w-full py-3 px-4 bg-gray-100 hover:bg-gray-200 text-gray-800 font-semibold rounded-xl transition">
              Get Started
            </button>
          </div>

          {/* Pro Plan */}
          <div className="bg-white p-8 rounded-2xl shadow-lg border-2 border-indigo-600 flex flex-col justify-between relative">
            <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-indigo-600 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
              Most Popular
            </span>
            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-2">Pro Publisher</h2>
              <p className="text-gray-500 text-sm mb-6">Best for growing teams and creators.</p>
              <div className="mb-6">
                <span className="text-4xl font-extrabold text-gray-900">$49</span>
                <span className="text-gray-500"> / month</span>
              </div>
              <ul className="space-y-3 mb-8 text-sm text-gray-600">
                <li className="flex items-center gap-2">✓ Unlimited projects</li>
                <li className="flex items-center gap-2">✓ Advanced analytics</li>
                <li className="flex items-center gap-2">✓ Priority 24/7 support</li>
                <li className="flex items-center gap-2">✓ Custom domain integration</li>
              </ul>
            </div>
            <button className="w-full py-3 px-4 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-xl transition shadow-md">
              Start Free Trial
            </button>
          </div>

          {/* Enterprise Plan */}
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-200 flex flex-col justify-between">
            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-2">Enterprise</h2>
              <p className="text-gray-500 text-sm mb-6">Custom solutions for large organizations.</p>
              <div className="mb-6">
                <span className="text-4xl font-extrabold text-gray-900">$99</span>
                <span className="text-gray-500"> / month</span>
              </div>
              <ul className="space-y-3 mb-8 text-sm text-gray-600">
                <li className="flex items-center gap-2">✓ Everything in Pro</li>
                <li className="flex items-center gap-2">✓ Dedicated account manager</li>
                <li className="flex items-center gap-2">✓ Custom API access</li>
                <li className="flex items-center gap-2">✓ 99.9% Uptime SLA</li>
              </ul>
            </div>
            <button className="w-full py-3 px-4 bg-gray-100 hover:bg-gray-200 text-gray-800 font-semibold rounded-xl transition">
              Contact Sales
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}