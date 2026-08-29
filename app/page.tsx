'use client';
import { useState } from "react";

const Page = () => {
  const [selectedPlan, setSelectedPlan] = useState(1);
  const [currentStep, setCurrentStep] = useState("pricing"); // "pricing" | "checkout" | "success"
  const [paymentMethod, setPaymentMethod] = useState("card");
  const [isProcessing, setIsProcessing] = useState(false);

  const creditPlans = [
    {
      name: "Starter",
      credits: 10,
      perCredit: "$0.45 per credit",
      price: "$4.50",
      popular: false,
    },
    {
      name: "Pro Publisher",
      credits: 25,
      perCredit: "$0.30 per credit",
      price: "$7.50",
      popular: true,
    },
    {
      name: "Unlimited Access",
      credits: 50,
      perCredit: "$0.20 per credit",
      price: "$10.00",
      popular: false,
    },
  ];

  const activePlan = creditPlans[selectedPlan];

  const handlePaymentSubmit = (e) => {
    e.preventDefault();
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setCurrentStep("success");
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-indigo-500 selection:text-white scroll-smooth">
      
      {/* 1. Header Navigation */}
      <header className="w-full border-b border-slate-800/80 bg-slate-950/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div 
            onClick={() => setCurrentStep("pricing")} 
            className="flex items-center gap-2 cursor-pointer"
          >
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center font-bold text-white shadow-lg shadow-indigo-500/30">
              P
            </div>
            <span className="font-bold text-lg tracking-tight text-white">PublishHub</span>
          </div>

          {currentStep === "pricing" ? (
            <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-400">
              <a href="#features" className="hover:text-white transition-colors">Features</a>
              <a href="#pricing" className="hover:text-white transition-colors">Pricing</a>
              <a href="#publishers" className="hover:text-white transition-colors">Publishers</a>
            </nav>
          ) : (
            <div className="text-xs text-slate-400 flex items-center gap-1.5 bg-slate-900 border border-slate-800 px-3 py-1.5 rounded-full">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              256-Bit SSL Encrypted
            </div>
          )}

          <div className="flex items-center gap-4">
            {currentStep === "pricing" && (
              <>
                <button className="text-sm font-medium text-slate-300 hover:text-white transition-colors px-3 py-2">
                  Log in
                </button>
                <a href="#pricing" className="text-sm font-medium bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2 rounded-lg transition-all shadow-md shadow-indigo-600/20">
                  Get Started
                </a>
              </>
            )}
          </div>
        </div>
      </header>

      {/* Background Decorative Ambient Glows */}
      <div className="fixed top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-600/15 rounded-full blur-[120px] pointer-events-none" />
      <div className="fixed top-2/3 left-1/4 w-[400px] h-[400px] bg-purple-600/10 rounded-full blur-[100px] pointer-events-none" />

      {/* MAIN CONTENT AREA */}
      {currentStep === "pricing" && (
        <main className="flex-1 flex flex-col relative overflow-hidden">
          
          {/* ================= SECTION A: PRICING ================= */}
          <section id="pricing" className="px-6 py-16 max-w-7xl mx-auto w-full flex flex-col items-center">
            <div className="text-center max-w-2xl mb-16 relative z-10 space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-indigo-400 bg-indigo-950/80 border border-indigo-800/60 px-3 py-1.5 rounded-full shadow-inner">
                <span className="w-2 h-2 rounded-full bg-indigo-400 animate-pulse" />
                Simple Pay-As-You-Go
              </div>
              <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-white">
                Choose Your Credits
              </h1>
              <p className="text-slate-400 text-base sm:text-lg leading-relaxed font-normal max-w-xl mx-auto">
                Purchase credits to unlock premium stories, support creators, and follow your favorite publishers directly from home.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-6xl w-full relative z-10 items-stretch">
              {creditPlans.map((plan, idx) => {
                const isSelected = selectedPlan === idx;
                return (
                  <div
                    key={idx}
                    onClick={() => setSelectedPlan(idx)}
                    className={`relative flex flex-col justify-between p-8 rounded-3xl border transition-all duration-300 cursor-pointer ${
                      plan.popular
                        ? "bg-slate-900/90 border-indigo-500/80 shadow-2xl shadow-indigo-500/20 lg:-translate-y-2 ring-1 ring-indigo-500/50"
                        : "bg-slate-900/40 border-slate-800/80 hover:border-slate-700 hover:bg-slate-900/60"
                    } backdrop-blur-xl`}
                  >
                    {plan.popular && (
                      <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-gradient-to-r from-indigo-500 to-purple-500 text-white text-[11px] font-bold uppercase tracking-wider px-4 py-1 rounded-full shadow-md">
                        Most Popular
                      </div>
                    )}

                    <div className="space-y-6">
                      <div className="text-center border-b border-slate-800/80 pb-6">
                        <span className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
                          {plan.name}
                        </span>
                        <div className="mt-2 flex items-baseline justify-center gap-1">
                          <span className="text-5xl font-black text-white tracking-tight">{plan.credits}</span>
                          <span className="text-sm font-medium text-slate-400">Credits</span>
                        </div>
                      </div>

                      <div className="text-center space-y-1">
                        <div className="text-3xl font-extrabold text-white">{plan.price}</div>
                        <p className="text-xs font-medium text-indigo-400">{plan.perCredit}</p>
                      </div>

                      <ul className="space-y-3 pt-2 text-xs text-slate-300">
                        <li className="flex items-center gap-2">
                          <svg className="w-4 h-4 text-emerald-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"/></svg>
                          Instant account deposit
                        </li>
                        <li className="flex items-center gap-2">
                          <svg className="w-4 h-4 text-emerald-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"/></svg>
                          No monthly subscription fee
                        </li>
                        <li className="flex items-center gap-2">
                          <svg className="w-4 h-4 text-emerald-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"/></svg>
                          Credits never expire
                        </li>
                      </ul>
                    </div>

                    <div className="mt-8 pt-4">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedPlan(idx);
                          setCurrentStep("checkout");
                        }}
                        className={`w-full py-3.5 px-4 rounded-xl font-bold text-sm transition-all shadow-lg ${
                          isSelected 
                            ? "bg-indigo-600 hover:bg-indigo-500 text-white shadow-indigo-600/30" 
                            : "bg-slate-800 hover:bg-slate-700 text-slate-200"
                        }`}
                      >
                        Buy {plan.credits} Credits
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* ================= SECTION B: FEATURES ================= */}
          <section id="features" className="px-6 py-20 border-t border-slate-800/60 max-w-7xl mx-auto w-full relative z-10">
            <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
              <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
                Powerful Features
              </h2>
              <p className="text-slate-400 text-base">
                Everything you need to publish, scale, and monetize seamlessly.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Feature 1 */}
              <div className="bg-slate-900/50 border border-slate-800 p-8 rounded-3xl backdrop-blur-xl hover:border-indigo-500/50 transition-all">
                <div className="w-12 h-12 bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 rounded-2xl flex items-center justify-center text-2xl font-bold mb-6">
                  🚀
                </div>
                <h3 className="text-xl font-bold text-white mb-2">Fast Performance</h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  Optimized for extreme speed and minimal latency to deliver the best reading and publishing experience.
                </p>
              </div>

              {/* Feature 2 */}
              <div className="bg-slate-900/50 border border-slate-800 p-8 rounded-3xl backdrop-blur-xl hover:border-indigo-500/50 transition-all">
                <div className="w-12 h-12 bg-purple-500/10 border border-purple-500/20 text-purple-400 rounded-2xl flex items-center justify-center text-2xl font-bold mb-6">
                  🔒
                </div>
                <h3 className="text-xl font-bold text-white mb-2">Bank-Grade Security</h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  End-to-end encryption ensuring creator content and user transactions stay fully protected.
                </p>
              </div>

              {/* Feature 3 */}
              <div className="bg-slate-900/50 border border-slate-800 p-8 rounded-3xl backdrop-blur-xl hover:border-indigo-500/50 transition-all">
                <div className="w-12 h-12 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-2xl flex items-center justify-center text-2xl font-bold mb-6">
                  📊
                </div>
                <h3 className="text-xl font-bold text-white mb-2">Smart Analytics</h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  Real-time insights and analytics dashboard to track audience engagement and revenue growth.
                </p>
              </div>
            </div>
          </section>

          {/* ================= SECTION C: PUBLISHERS ================= */}
          <section id="publishers" className="px-6 py-20 border-t border-slate-800/60 max-w-7xl mx-auto w-full relative z-10">
            <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
              <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
                Trusted by Top Publishers
              </h2>
              <p className="text-slate-400 text-base">
                Join thousands of independent media houses and creators worldwide.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
              {/* Testimonial 1 */}
              <div className="bg-slate-900/40 border border-slate-800/80 p-8 rounded-3xl backdrop-blur-xl">
                <p className="text-slate-300 italic text-sm sm:text-base leading-relaxed mb-6">
                  "PublishHub transformed our reader subscription model. The pay-per-credit structure boosted our monthly reader retention by 40%."
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 text-white font-bold flex items-center justify-center text-sm">
                    AH
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-sm">Ali Hassan</h4>
                    <p className="text-xs text-slate-400">Editor-in-Chief, TechWeekly</p>
                  </div>
                </div>
              </div>

              {/* Testimonial 2 */}
              <div className="bg-slate-900/40 border border-slate-800/80 p-8 rounded-3xl backdrop-blur-xl">
                <p className="text-slate-300 italic text-sm sm:text-base leading-relaxed mb-6">
                  "Setting up our publication took less than ten minutes. The analytics tools give us clear direction on what our readers love most."
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-purple-500 to-pink-500 text-white font-bold flex items-center justify-center text-sm">
                    SK
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-sm">Sara Khan</h4>
                    <p className="text-xs text-slate-400">Founder, Digital Pulse Media</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Brand Logos */}
            <div className="border-t border-slate-800/40 pt-10 text-center">
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-6">
                Featured in top global publications
              </p>
              <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-50 font-bold text-sm tracking-wider text-slate-400">
                <span>TECH CRUNCH</span>
                <span>FORBES</span>
                <span>WIRED</span>
                <span>THE VERGE</span>
              </div>
            </div>
          </section>

        </main>
      )}

      {/* 3. STEP 2: CHECKOUT PAGE VIEW */}
      {currentStep === "checkout" && (
        <main className="flex-1 max-w-6xl w-full mx-auto px-6 py-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start relative overflow-hidden z-10">
          
          {/* Order Summary Column */}
          <div className="lg:col-span-5 space-y-6">
            <button 
              onClick={() => setCurrentStep("pricing")}
              className="text-xs text-indigo-400 hover:text-indigo-300 flex items-center gap-1 font-medium"
            >
              ← Back to plans
            </button>

            <div>
              <h1 className="text-3xl font-black text-white">Checkout</h1>
              <p className="text-sm text-slate-400 mt-1">Complete your purchase to receive credits instantly.</p>
            </div>

            <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 backdrop-blur-xl space-y-5">
              <div className="flex justify-between items-start border-b border-slate-800 pb-4">
                <div>
                  <h3 className="text-lg font-bold text-white">{activePlan.name} Plan</h3>
                  <p className="text-xs text-indigo-400 font-medium">{activePlan.credits} Credits</p>
                </div>
                <span className="text-2xl font-black text-white">{activePlan.price}</span>
              </div>

              <div className="space-y-3 text-xs text-slate-300">
                <div className="flex justify-between">
                  <span className="text-slate-400">Rate per credit</span>
                  <span>{activePlan.perCredit}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Taxes & Fees</span>
                  <span className="text-emerald-400">$0.00</span>
                </div>
                <div className="border-t border-slate-800 pt-3 flex justify-between items-center text-sm font-bold text-white">
                  <span>Total Amount</span>
                  <span className="text-xl text-indigo-400">{activePlan.price}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Form Column */}
          <div className="lg:col-span-7 bg-slate-900/80 border border-slate-800/80 rounded-3xl p-6 sm:p-8 backdrop-blur-xl shadow-2xl">
            <h2 className="text-xl font-bold text-white mb-6">Payment Method</h2>

            <div className="grid grid-cols-3 gap-3 mb-6">
              {["card", "paypal", "applepay"].map((method) => (
                <button
                  key={method}
                  type="button"
                  onClick={() => setPaymentMethod(method)}
                  className={`p-3 rounded-xl border text-xs font-semibold capitalize flex items-center justify-center gap-2 transition-all ${
                    paymentMethod === method
                      ? "bg-indigo-600/10 border-indigo-500 text-indigo-400"
                      : "bg-slate-950/40 border-slate-800 text-slate-400 hover:border-slate-700"
                  }`}
                >
                  {method === "card" && "💳 Card"}
                  {method === "paypal" && "🅿️ PayPal"}
                  {method === "applepay" && "🍎 Apple Pay"}
                </button>
              ))}
            </div>

            <form onSubmit={handlePaymentSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1.5">Cardholder Name</label>
                <input
                  type="text"
                  required
                  placeholder="John Doe"
                  className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-white placeholder-slate-600 text-sm focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1.5">Card Number</label>
                <input
                  type="text"
                  required
                  maxLength={19}
                  placeholder="4532 •••• •••• 8892"
                  className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-white placeholder-slate-600 text-sm focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1.5">Expiry Date</label>
                  <input
                    type="text"
                    required
                    placeholder="MM/YY"
                    maxLength={5}
                    className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-white placeholder-slate-600 text-sm focus:outline-none focus:border-indigo-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1.5">CVC / CVV</label>
                  <input
                    type="password"
                    required
                    maxLength={4}
                    placeholder="•••"
                    className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-white placeholder-slate-600 text-sm focus:outline-none focus:border-indigo-500"
                  />
                </div>
              </div>

              <div className="pt-4">
                <button
                  type="submit"
                  disabled={isProcessing}
                  className="w-full py-3.5 px-6 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm transition-all shadow-lg shadow-indigo-600/30 flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  {isProcessing ? "Processing Payment..." : `Pay ${activePlan.price} Now`}
                </button>
              </div>
            </form>
          </div>
        </main>
      )}

      {/* 4. STEP 3: SUCCESS STATE */}
      {currentStep === "success" && (
        <main className="flex-1 flex flex-col items-center justify-center px-6 py-16 text-center z-10">
          <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 flex items-center justify-center text-2xl mb-6 animate-bounce">
            ✓
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-white mb-2">Payment Successful!</h1>
          <p className="text-slate-400 text-sm max-w-md mb-8">
            {activePlan.credits} credits have been successfully added to your account balance.
          </p>
          <button
            onClick={() => setCurrentStep("pricing")}
            className="bg-slate-800 hover:bg-slate-700 text-white px-6 py-2.5 rounded-xl text-sm font-medium transition-colors"
          >
            Return to Dashboard
          </button>
        </main>
      )}

      {/* Footer */}
      <footer className="w-full border-t border-slate-800/80 bg-slate-950 py-6 text-center text-xs text-slate-500 relative z-10">
        © {new Date().getFullYear()} PublishHub Inc. All rights reserved.
      </footer>
    </div>
  );
};

export default Page;
