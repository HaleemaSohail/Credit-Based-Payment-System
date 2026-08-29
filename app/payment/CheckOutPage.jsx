'use client';
import { useState } from "react";
import { useRouter } from "next/navigation"; // Router import kiya navigation ke liye

const CheckoutPage = ({ selectedPlan = { name: "Pro Publisher", credits: 25, price: "$7.50", perCredit: "$0.30 per credit" } }) => {
  const [paymentMethod, setPaymentMethod] = useState("card");
  const [isProcessing, setIsProcessing] = useState(false);
  const router = useRouter();

  const handlePayment = (e) => {
    e.preventDefault();
    setIsProcessing(true);

    setTimeout(() => {
      // 1. Current credits ko localStorage se read karein
      const currentCredits = parseInt(localStorage.getItem("credits") || "0", 10);
      
      // 2. Naye plan ke credits add karein
      const updatedCredits = currentCredits + selectedPlan.credits;
      
      // 3. LocalStorage mein new balance save karein
      localStorage.setItem("credits", updatedCredits.toString());

      setIsProcessing(false);
      
      // 4. Dashboard page par redirect karein
      router.push("/dashboard"); 
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-indigo-500 selection:text-white">
      {/* Header Bar */}
      <header className="w-full border-b border-slate-800/80 bg-slate-950/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div 
            onClick={() => router.push('/dashboard')} 
            className="flex items-center gap-2 cursor-pointer hover:opacity-80 transition-opacity"
          >
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center font-bold text-white shadow-lg shadow-indigo-500/30">
              P
            </div>
            <span className="font-bold text-lg tracking-tight text-white">PublishHub</span>
          </div>
          <div className="text-xs text-slate-400 flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
            256-Bit SSL Encrypted
          </div>
        </div>
      </header>

      {/* Main Checkout Container */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-6 py-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start relative overflow-hidden">
        
        {/* Background Glows */}
        <div className="absolute top-1/4 right-10 w-[400px] h-[400px] bg-indigo-600/10 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-10 left-10 w-[300px] h-[300px] bg-purple-600/10 rounded-full blur-[100px] pointer-events-none" />

        {/* Left Side: Order Summary */}
        <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-24">
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-indigo-400 bg-indigo-950/80 border border-indigo-800/60 px-3 py-1 rounded-full">
              Checkout Summary
            </span>
            <h1 className="text-3xl font-black text-white mt-3">Complete Your Order</h1>
            <p className="text-sm text-slate-400 mt-1">Review your selected credit package before processing payment.</p>
          </div>

          {/* Selected Plan Details Card */}
          <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 backdrop-blur-xl space-y-5">
            <div className="flex justify-between items-start border-b border-slate-800 pb-4">
              <div>
                <h3 className="text-lg font-bold text-white">{selectedPlan.name} Plan</h3>
                <p className="text-xs text-indigo-400 font-medium">{selectedPlan.credits} Credits Deposit</p>
              </div>
              <span className="text-2xl font-black text-white">{selectedPlan.price}</span>
            </div>

            <div className="space-y-3 text-xs text-slate-300">
              <div className="flex justify-between">
                <span className="text-slate-400">Rate</span>
                <span>{selectedPlan.perCredit}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Subtotal</span>
                <span>{selectedPlan.price}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Tax</span>
                <span className="text-emerald-400">Calculated at checkout ($0.00)</span>
              </div>
              <div className="border-t border-slate-800 pt-3 flex justify-between items-center text-sm font-bold text-white">
                <span>Total Due</span>
                <span className="text-xl text-indigo-400">{selectedPlan.price}</span>
              </div>
            </div>
          </div>

          {/* Guarantees Box */}
          <div className="p-4 rounded-xl bg-slate-900/30 border border-slate-800/60 space-y-2 text-xs text-slate-400">
            <div className="flex items-center gap-2 text-slate-200 font-medium">
              <svg className="w-4 h-4 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"/>
              </svg>
              Instant Credit Delivery
            </div>
            <p className="pl-6">Credits will be added to your balance immediately after payment confirmation.</p>
          </div>
        </div>

        {/* Right Side: Payment Details Form */}
        <div className="lg:col-span-7 bg-slate-900/80 border border-slate-800/80 rounded-3xl p-6 sm:p-8 backdrop-blur-xl shadow-2xl relative z-10">
          <h2 className="text-xl font-bold text-white mb-6">Payment Method</h2>

          {/* Payment Method Selector Tabs */}
          <div className="grid grid-cols-3 gap-3 mb-6">
            <button
              type="button"
              onClick={() => setPaymentMethod("card")}
              className={`p-3 rounded-xl border text-xs font-semibold flex flex-col items-center justify-center gap-2 transition-all ${
                paymentMethod === "card"
                  ? "bg-indigo-600/10 border-indigo-500 text-indigo-400"
                  : "bg-slate-950/40 border-slate-800 text-slate-400 hover:border-slate-700"
              }`}
            >
              💳 Credit / Debit
            </button>

            <button
              type="button"
              onClick={() => setPaymentMethod("paypal")}
              className={`p-3 rounded-xl border text-xs font-semibold flex flex-col items-center justify-center gap-2 transition-all ${
                paymentMethod === "paypal"
                  ? "bg-indigo-600/10 border-indigo-500 text-indigo-400"
                  : "bg-slate-950/40 border-slate-800 text-slate-400 hover:border-slate-700"
              }`}
            >
              🅿️ PayPal
            </button>

            <button
              type="button"
              onClick={() => setPaymentMethod("applepay")}
              className={`p-3 rounded-xl border text-xs font-semibold flex flex-col items-center justify-center gap-2 transition-all ${
                paymentMethod === "applepay"
                  ? "bg-indigo-600/10 border-indigo-500 text-indigo-400"
                  : "bg-slate-950/40 border-slate-800 text-slate-400 hover:border-slate-700"
              }`}
            >
              🍎 Apple Pay
            </button>
          </div>

          {/* Payment Form */}
          <form onSubmit={handlePayment} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1.5">Cardholder Name</label>
              <input
                type="text"
                required
                placeholder="Haleema Sohail"
                className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-white placeholder-slate-600 text-sm focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1.5">Card Number</label>
              <input
                type="text"
                required
                maxLength={19}
                placeholder="4532 •••• •••• 8892"
                className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-white placeholder-slate-600 text-sm focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all"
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
                  className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-white placeholder-slate-600 text-sm focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1.5">CVC / CVV</label>
                <input
                  type="password"
                  required
                  maxLength={4}
                  placeholder="•••"
                  className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-white placeholder-slate-600 text-sm focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all"
                />
              </div>
            </div>

            <div className="pt-4">
              <button
                type="submit"
                disabled={isProcessing}
                className="w-full py-3.5 px-6 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm transition-all shadow-lg shadow-indigo-600/30 flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {isProcessing ? (
                  <>
                    <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Processing Payment...
                  </>
                ) : (
                  `Pay ${selectedPlan.price} Now`
                )}
              </button>
            </div>
          </form>
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full border-t border-slate-800/80 bg-slate-950 py-6 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} PublishHub Inc. All rights reserved.
      </footer>
    </div>
  );
};

export default CheckoutPage;