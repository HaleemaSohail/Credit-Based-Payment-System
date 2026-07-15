'use client';

import { Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import "./layout.css";
import { confirmPayment } from "../action";

function CheckoutContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const credits = searchParams.get("credits");
  const price = searchParams.get("price");

  const handlePayment = async () => {
    const result = await confirmPayment(credits);

    if (result.success) {
      router.push("/payment/success");
    }
  };

  return (
    <div className="checkout">
      <div className="checkout-card">
        <h1>Checkout</h1>

        <p><strong>Credits:</strong> {credits}</p>
        <p><strong>Price:</strong> {price}</p>

        <button onClick={handlePayment}>
          Confirm Payment
        </button>
      </div>
    </div>
  );
}

export default function Page() {
  return (
    <Suspense fallback={<p>Loading...</p>}>
      <CheckoutContent />
    </Suspense>
  );
}