
import React, { useState, useEffect } from "react";
import axios from "axios";

const Summary = () => {
  const [holdings, setHoldings] = useState([]);

  // Get logged-in user
  let user = {};

  try {
    user = JSON.parse(localStorage.getItem("user") || "{}");
  } catch (error) {
    user = {};
  }

  // Fetch holdings from MongoDB
  useEffect(() => {
    axios
      .get("http://localhost:3002/allHoldings")
      .then((res) => {
        setHoldings(res.data);
      })
      .catch((error) => {
        console.error("Error fetching holdings:", error);
      });
  }, []);

  // Calculate summary
  const totalInvestment = holdings.reduce(
    (total, stock) => total + stock.avg * stock.qty,
    0
  );

  const currentValue = holdings.reduce(
    (total, stock) => total + stock.price * stock.qty,
    0
  );

  const profitLoss = currentValue - totalInvestment;

  const profitPercentage =
    totalInvestment > 0
      ? (profitLoss / totalInvestment) * 100
      : 0;

  const formatValue = (value) =>
    (value / 1000).toFixed(2) + "k";

  return (
    <>
      {/* Username */}
      <div className="username">
        <h6>Hi, {user.name || "User"}!</h6>
        <hr className="divider" />
      </div>

      {/* Equity */}
      <div className="section">
        <span>
          <p>Equity</p>
        </span>

        <div className="data">
          <div className="first">
            <h3>3.74k</h3>
            <p>Margin available</p>
          </div>

          <hr />

          <div className="second">
            <p>
              Margins used <span>0</span>
            </p>
            <p>
              Opening balance <span>3.74k</span>
            </p>
          </div>
        </div>

        <hr className="divider" />
      </div>

      {/* Dynamic Holdings */}
      <div className="section">
        <span>
          <p>Holdings ({holdings.length})</p>
        </span>

        <div className="data">
          <div className="first">
            <h3 className={profitLoss >= 0 ? "profit" : "loss"}>
              {profitLoss >= 0 ? "+" : "-"}
              {formatValue(Math.abs(profitLoss))}
              <small>
                {" "}
                {profitLoss >= 0 ? "+" : ""}
                {profitPercentage.toFixed(2)}%
              </small>
            </h3>

            <p>P&L</p>
          </div>

          <hr />

          <div className="second">
            <p>
              Current Value <span>{formatValue(currentValue)}</span>
            </p>

            <p>
              Investment <span>{formatValue(totalInvestment)}</span>
            </p>
          </div>
        </div>

        <hr className="divider" />
      </div>
    </>
  );
};

export default Summary;
