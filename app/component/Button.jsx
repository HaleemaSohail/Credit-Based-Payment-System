'use client';

import { useRouter } from "next/navigation";
import "./layout.css";

const Button = (plan) => {
  const router = useRouter();

  const handleCheckout = () => {
    router.push(
      `/payment?credits=${plan.credits}&price=${encodeURIComponent(plan.price)}`
    );
  };
  

  return (
    <div className="card">
      <h1>{plan.credits} Credits</h1>
      <p>{plan.perCredit}</p>
      <h3>{plan.price}</h3>

      <button onClick={handleCheckout}>
        Pay with Stripe
      </button>
    </div>
  );
};

export default Button;