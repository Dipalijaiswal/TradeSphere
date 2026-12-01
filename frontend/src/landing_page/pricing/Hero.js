
import React from "react";

function Hero() {
  return (
    <div className="container">

      {/* Pricing Heading */}
      <div className="row py-5 mt-5 border-bottom text-center">
        <div className="col-12">
          <h1>Pricing</h1>
          <h3 className="text-muted mt-3 fs-5">
            Free equity investments and flat ₹20 intraday and F&O trades
          </h3>
        </div>
      </div>

      {/* Pricing Details */}
      <div className="row py-5 mt-4 text-center">

        {/* Equity Delivery */}
        <div className="col-12 col-md-4 p-4">
          <img
            src="/media/images/pricingEquity.svg"
            alt="Equity delivery"
            className="img-fluid mb-4"
            style={{ maxHeight: "120px" }}
          />

          <h2 className="fs-3">Free equity delivery</h2>

          <p className="text-muted">
            All equity delivery investments (NSE, BSE), are absolutely
            free — ₹0 brokerage.
          </p>
        </div>

        {/* Intraday and F&O */}
        <div className="col-12 col-md-4 p-4">
          <img
            src="/media/images/intradayTrades.svg"
            alt="Intraday trades"
            className="img-fluid mb-4"
            style={{ maxHeight: "120px" }}
          />

          <h2 className="fs-3">Intraday and F&O trades</h2>

          <p className="text-muted">
            Flat ₹20 or 0.03% (whichever is lower) per executed order
            on intraday trades across equity, currency, and commodity trades.
          </p>
        </div>

        {/* Mutual Funds */}
        <div className="col-12 col-md-4 p-4">
          <img
            src="/media/images/pricingMF.svg"
            alt="Mutual funds"
            className="img-fluid mb-4"
            style={{ maxHeight: "120px" }}
          />

          <h2 className="fs-3">Free direct MF</h2>

          <p className="text-muted">
            All direct mutual fund investments are absolutely free —
            ₹0 commissions and DP charges.
          </p>
        </div>

      </div>
    </div>
  );
}

export default Hero;
