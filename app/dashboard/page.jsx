'use client';
import { useEffect, useState } from "react";
import Link from "next/link"; // Navigation link import kiya

const Page = () => {
  const [credits, setCredits] = useState(0);

  useEffect(() => {
    const storedCredits = localStorage.getItem("credits");
    setCredits(storedCredits ? parseInt(storedCredits) : 25);
  }, []);

  const transactions = [
    { id: 1, date: "18 July 2026", credits: 25, amount: "$7.50", status: "Successful" },
    { id: 2, date: "15 July 2026", credits: 15, amount: "$5.50", status: "Successful" },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans p-6 sm:p-10 relative overflow-hidden selection:bg-indigo-500 selection:text-white">
      
      {/* Background Decorative Glows */}
      <div className="absolute top-10 right-10 w-[400px] h-[400px] bg-indigo-600/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-[300px] h-[300px] bg-purple-600/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-6xl mx-auto space-y-10 relative z-10">

        {/* 1. Header Section */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800/80 pb-6">
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-indigo-400 bg-indigo-950/80 border border-indigo-800/60 px-3 py-1 rounded-full shadow-inner">
              Account Overview
            </span>
            <h1 className="text-3xl sm:text-4xl font-black text-white mt-2 tracking-tight">
              Dashboard
            </h1>
            <p className="text-slate-400 text-sm mt-1">
              Manage your active credits and monitor purchase history.
            </p>
          </div>

          {/* Credits Counter & Buy Credits Button */}
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-3 bg-slate-900/80 border border-slate-800 p-3 rounded-2xl backdrop-blur-xl shadow-lg">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center text-white text-lg font-bold shadow-md shadow-indigo-500/30">
                ⚡
              </div>
              <div>
                <p className="text-xs text-slate-400 font-medium">Available Credits</p>
                <p className="text-xl font-black text-white">{credits}</p>
              </div>
            </div>

            {/* Buy Credits Button */}
            <Link
              href="/checkout"
              className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-bold text-xs uppercase tracking-wider px-5 py-4 rounded-2xl shadow-lg shadow-indigo-600/30 transition-all duration-300 hover:scale-[1.03] active:scale-[0.97] flex items-center gap-2 border border-indigo-500/30"
            >
              <span>+</span>
              <span>Buy Credits</span>
            </Link>
          </div>
        </div>

        {/* 2. Key Metrics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          {/* Card 1: Total Credits */}
          <div className="bg-slate-900/50 border border-slate-800/80 hover:border-indigo-500/50 p-6 rounded-3xl backdrop-blur-xl transition-all duration-300 shadow-xl group">
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">Total Credits</span>
              <div className="w-10 h-10 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 flex items-center justify-center text-lg group-hover:scale-110 transition-transform">
                💳
              </div>
            </div>
            <div className="text-4xl font-black text-white tracking-tight">{credits}</div>
            <p className="text-xs text-slate-400 mt-3 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              Ready to use for reading & stories
            </p>
          </div>

          {/* Card 2: Last Purchase */}
          <div className="bg-slate-900/50 border border-slate-800/80 hover:border-indigo-500/50 p-6 rounded-3xl backdrop-blur-xl transition-all duration-300 shadow-xl group">
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">Last Purchase</span>
              <div className="w-10 h-10 rounded-2xl bg-purple-500/10 border border-purple-500/20 text-purple-400 flex items-center justify-center text-lg group-hover:scale-110 transition-transform">
                🛍️
              </div>
            </div>
            <div className="flex items-baseline justify-between">
              <span className="text-2xl font-black text-white">25 Credits</span>
              <span className="text-lg font-bold text-indigo-400">$7.50</span>
            </div>
            <p className="text-xs text-slate-400 mt-3">Pro Publisher Plan</p>
          </div>

          {/* Card 3: Payment Status */}
          <div className="bg-slate-900/50 border border-slate-800/80 hover:border-indigo-500/50 p-6 rounded-3xl backdrop-blur-xl transition-all duration-300 shadow-xl group">
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">Payment Status</span>
              <div className="w-10 h-10 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center text-lg group-hover:scale-110 transition-transform">
                ✅
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xl font-extrabold text-emerald-400">Successful</span>
            </div>
            <p className="text-xs text-slate-400 mt-3">Account in good standing</p>
          </div>

        </div>

        {/* 3. Transaction History Table */}
        <div className="bg-slate-900/60 border border-slate-800/80 rounded-3xl p-6 sm:p-8 backdrop-blur-xl shadow-2xl space-y-6">
          <div className="flex items-center justify-between border-b border-slate-800/80 pb-4">
            <div>
              <h2 className="text-xl font-bold text-white tracking-tight">Recent Transactions</h2>
              <p className="text-xs text-slate-400 mt-0.5">Full record of your credit deposits</p>
            </div>
            <span className="text-xs text-slate-500 font-mono bg-slate-950 px-3 py-1 rounded-full border border-slate-800">
              {transactions.length} Records
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm border-collapse">
              <thead>
                <tr className="border-b border-slate-800 text-xs text-slate-400 font-semibold uppercase tracking-wider">
                  <th className="pb-4 px-4">Date</th>
                  <th className="pb-4 px-4">Credits Added</th>
                  <th className="pb-4 px-4">Amount</th>
                  <th className="pb-4 px-4 text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/50">
                {transactions.map((tx) => (
                  <tr key={tx.id} className="hover:bg-slate-800/30 transition-colors">
                    <td className="py-4 px-4 font-medium text-slate-200">{tx.date}</td>
                    <td className="py-4 px-4 text-slate-300">
                      <span className="font-bold text-white">{tx.credits}</span> Credits
                    </td>
                    <td className="py-4 px-4 font-semibold text-indigo-400">{tx.amount}</td>
                    <td className="py-4 px-4 text-right">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                        {tx.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Page;