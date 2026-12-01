import React, { useContext, useState } from "react";
import { Link } from "react-router-dom";

import GeneralContext from "./GeneralContext";

const Funds = () => {
  const {
    balance,
    initialBalance,
    deposits,
    withdrawals,
    usedMargin,
    addFunds,
    withdrawFunds,
  } = useContext(GeneralContext);
  const [activeAction, setActiveAction] = useState("");
  const [amount, setAmount] = useState("");
  const [error, setError] = useState("");

  const formatCurrency = (value) => {
    const numericValue = Number.isFinite(Number(value)) ? Number(value) : 0;

    return numericValue.toLocaleString("en-IN", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
  };

  const handleFundsSubmit = (event) => {
    event.preventDefault();
    try {
      if (activeAction === "Add funds") {
        addFunds(amount);
      } else {
        withdrawFunds(amount);
      }
      setAmount("");
      setError("");
      setActiveAction("");
    } catch (fundsError) {
      setError(fundsError.message);
    }
  };

  return (
    <>
      <div className="funds">
        <p>Paper account · Virtual funds only</p>
        <button
          type="button"
          className="btn btn-green"
          onClick={() => {
            setActiveAction("Add funds");
            setError("");
          }}
        >
          Add funds
        </button>
        <button
          type="button"
          className="btn btn-blue"
          onClick={() => {
            setActiveAction("Withdraw");
            setError("");
          }}
        >
          Withdraw
        </button>
      </div>

      <div className="row">
        <div className="col">
          <span>
            <p>Equity</p>
          </span>

          <div className="table">
            <div className="data">
              <p>Available margin</p>
              <p className="imp colored">{formatCurrency(balance)}</p>
            </div>
            <div className="data">
              <p>Used margin</p>
              <p className="imp">{formatCurrency(usedMargin)}</p>
            </div>
            <div className="data">
              <p>Available cash</p>
              <p className="imp">{formatCurrency(balance)}</p>
            </div>
            <hr />
            <div className="data">
              <p>Opening Balance</p>
              <p>{formatCurrency(initialBalance)}</p>
            </div>
            <div className="data">
              <p>Virtual deposits</p>
              <p>{formatCurrency(deposits)}</p>
            </div>
            <div className="data">
              <p>Virtual withdrawals</p>
              <p>{formatCurrency(withdrawals)}</p>
            </div>
            <div className="data">
              <p>SPAN</p>
              <p>0.00</p>
            </div>
            <div className="data">
              <p>Delivery margin</p>
              <p>0.00</p>
            </div>
            <div className="data">
              <p>Exposure</p>
              <p>0.00</p>
            </div>
            <div className="data">
              <p>Options premium</p>
              <p>0.00</p>
            </div>
            <hr />
            <div className="data">
              <p>Collateral (Liquid funds)</p>
              <p>0.00</p>
            </div>
            <div className="data">
              <p>Collateral (Equity)</p>
              <p>0.00</p>
            </div>
            <div className="data">
              <p>Total Collateral</p>
              <p>0.00</p>
            </div>
          </div>
        </div>

        <div className="col">
          <div className="commodity">
            <p>You don't have a commodity account</p>
            <Link className="btn btn-blue" to="/signup">
              Open Account
            </Link>
          </div>
        </div>
      </div>

      {activeAction && (
        <div className="paper-modal-backdrop">
          <form className="paper-modal" onSubmit={handleFundsSubmit}>
            <h3>{activeAction}</h3>
            <p>Demo only: this changes virtual funds, not real money.</p>
            <label htmlFor="fund-amount">Amount (₹)</label>
            <input
              id="fund-amount"
              type="number"
              min="0.01"
              step="0.01"
              value={amount}
              onChange={(event) => setAmount(event.target.value)}
              required
              autoFocus
            />
            {error && (
              <p className="trade-error" role="alert">
                {error}
              </p>
            )}
            <div className="paper-modal-actions">
              <button type="submit" className="btn btn-blue">
                Confirm {activeAction === "Add funds" ? "deposit" : "withdrawal"}
              </button>
              <button
                type="button"
                className="btn btn-grey"
                onClick={() => {
                  setActiveAction("");
                  setAmount("");
                  setError("");
                }}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}
    </>
  );
};

export default Funds;
