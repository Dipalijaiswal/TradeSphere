
import React from "react";

function OpenAccount() {
  return (
    <div className="container py-5 mb-5">
      <div className="row text-center justify-content-center">

        {/* Main Heading */}
        <div className="col-12">
          <h1 className="display-5 mb-3">
            Open a Zerodha account
          </h1>

          <p className="text-muted fs-5 mb-4">
            Modern platforms and apps, ₹0 investments, and flat ₹20
            intraday and F&O trades.
          </p>
        </div>

        {/* Signup Button */}
        <div className="col-12">
          <a
            href="/signup"
            className="btn btn-primary btn-lg px-5 py-2"
          >
            Sign up Now
          </a>
        </div>

      </div>
    </div>
  );
}

export default OpenAccount;
