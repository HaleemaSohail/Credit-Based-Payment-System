'use client'
import Button from "./component/Button";

const Page = () => {
  const creditPlans = [
  {
    credits: 10,
    perCredit: "$0.30 each credit",
    price: "$4.50",
  },
  {
    credits: 15,
    perCredit: "$0.35 each credit",
    price: "$5.50",
  },
  {
    credits: 25,
    perCredit: "$0.40 each credit",
    price: "$7.50",
  },
];
  return (
    <div className="main">
      <div className="header">
        <h2>Choose Your Credits</h2>
        <h4>Choose and buy your credit and follow your favourite publisher at home.</h4>
      </div>

      <div className="card">
        {creditPlans.map((plan,idx)=> (
          <Button 
          key={idx}
          credits={plan.credits}
          perCredit={plan.perCredit}
          price={plan.price}
          />
        ))}
      </div>

    </div>
  )
}

export default Page;