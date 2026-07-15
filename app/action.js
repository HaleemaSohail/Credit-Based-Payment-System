'use server';

export async function confirmPayment(credits) {
  console.log("Payment Successful");
  console.log("Credits Added:", credits);

  return {
    success: true,
    credits,
  };
}