'use client';
import './layout.css';
import { useEffect, useState } from "react";

const Page = () => {
  const [credits, setCredits] = useState(0);

  useEffect(() => {
    const storedCredits = localStorage.getItem("credits");
    setCredits(storedCredits || 0);
  }, []);

  return (
    <div className='dashboard'> 
      <h1>Dashboard</h1>
      <h2>Available Credits: {credits}</h2>

      <div className="cards">

        <div className="card">
          <h2>Available Credits</h2>
          <h1>25</h1>
        </div>

        <div className="card">
          <h2>Last Purchase</h2>
          <p>25 Credits</p>
          <span>$7.50</span>
        </div>

        <div className="card">
          <h2>Payment Status</h2>
          <p className="success">Successful ✅</p>
        </div>

      </div>

      <div className="history">
        <h2>Recent Transactions</h2>

        <table>
          <thead>
            <tr>
              <th>Date</th>
              <th>Credits</th>
              <th>Amount</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            <tr>
              <td>18 July 2026</td>
              <td>25</td>
              <td>$7.50</td>
              <td>Successful</td>
            </tr>

            <tr>
              <td>15 July 2026</td>
              <td>15</td>
              <td>$5.50</td>
              <td>Successful</td>
            </tr>
          </tbody>
        </table>
      </div>

    </div>
  );
};

export default Page;