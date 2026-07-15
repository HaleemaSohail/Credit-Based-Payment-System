'use client';
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

const Page = () => {
  const [credits, setCredits] = useState(0);
const router = useRouter();
  useEffect(() => {
    const storedCredits = localStorage.getItem("credits");
    setCredits(storedCredits);
  }, []);

  return (
    <div className="success">
      <h1>🎉 Payment Successful</h1>
      <h2>{credits} Credits Added Successfully</h2>
      
      <p>✅ Confirmation Email Sent Successfully</p>
      <p>Thank You!</p>

      <button onClick={() => router.push("/dashboard")}>
       Go to Dashboard
      </button>
    </div>
  );
};

export default Page;