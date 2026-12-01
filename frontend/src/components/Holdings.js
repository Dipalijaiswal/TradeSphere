
import React, { useState, useEffect, useContext } from "react";
import axios from "axios";
import { VerticalGraph } from "./VerticalGraph";
import GeneralContext from "./GeneralContext";

const Holdings = () => {
  const [allHoldings, setAllHoldings] = useState([]);
  const { holdings: paperHoldings } = useContext(GeneralContext);

  useEffect(() => {
    axios
      .get("http://localhost:3002/allHoldings")
      .then((res) => {
        setAllHoldings(res.data);
      })
      .catch((error) => {
        console.error("Error fetching holdings:", error);
      });
  }, []);

  const visibleHoldings = allHoldings
    .map((stock) => {
      const paperHolding = paperHoldings[stock.name];
      return paperHolding
        ? {
            ...stock,
            qty: paperHolding.quantity,
            avg: paperHolding.averagePrice,
          }
        : stock;
    })
    .filter((stock) => stock.qty > 0);

  // Calculate total investment
  const totalInvestment = visibleHoldings.reduce(
    (total, stock) => total + stock.avg * stock.qty,
    0
  );

  // Calculate current value
  const currentValue = visibleHoldings.reduce(
    (total, stock) => total + stock.price * stock.qty,
    0
  );

  // Calculate profit or loss
  const profitLoss = currentValue - totalInvestment;

  // Calculate profit/loss percentage
  const profitLossPercentage =
    totalInvestment > 0
      ? (profitLoss / totalInvestment) * 100
      : 0;

  // Graph data
  const labels = visibleHoldings.map((stock) => stock.name);

  const data = {
    labels,
    datasets: [
      {
        label: "Stock Price",
        data: visibleHoldings.map((stock) => stock.price),
        backgroundColor: "rgba(255, 99, 132, 0.5)",
      },
    ],
  };

  // Format currency
  const formatCurrency = (value) => {
    const numericValue = Number.isFinite(Number(value)) ? Number(value) : 0;

    return numericValue.toLocaleString("en-IN", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
  };

  return (
    <>
      <h3 className="title">
        Holdings ({visibleHoldings.length})
      </h3>

      <div className="order-table">
        <table>
          <thead>
            <tr>
              <th>Instrument</th>
              <th>Qty.</th>
              <th>Avg. cost</th>
              <th>LTP</th>
              <th>Cur. val</th>
              <th>P&L</th>
              <th>Net chg.</th>
              <th>Day chg.</th>
            </tr>
          </thead>

          <tbody>
            {visibleHoldings.map((stock) => {
              const curValue = stock.price * stock.qty;
              const investment = stock.avg * stock.qty;
              const profit = curValue - investment;

              return (
                <tr key={stock._id}>
                  <td>{stock.name}</td>
                  <td>{stock.qty}</td>
                  <td>{stock.avg.toFixed(2)}</td>
                  <td>{stock.price.toFixed(2)}</td>
                  <td>{curValue.toFixed(2)}</td>

                  <td className={profit >= 0 ? "profit" : "loss"}>
                    {profit.toFixed(2)}
                  </td>

                  <td className={stock.net?.startsWith("-") ? "loss" : "profit"}>
                    {stock.net}
                  </td>

                  <td className={stock.day?.startsWith("-") ? "loss" : "profit"}>
                    {stock.day}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Dynamic investment summary */}
      <div className="row">
        <div className="col">
          <h5>₹{formatCurrency(totalInvestment)}</h5>
          <p>Total investment</p>
        </div>

        <div className="col">
          <h5>₹{formatCurrency(currentValue)}</h5>
          <p>Current value</p>
        </div>

        <div className="col">
          <h5 className={profitLoss >= 0 ? "profit" : "loss"}>
            ₹{formatCurrency(profitLoss)}
            {" "}({profitLossPercentage.toFixed(2)}%)
          </h5>
          <p>P&L</p>
        </div>
      </div>

      <VerticalGraph data={data} />
    </>
  );
};

export default Holdings;
