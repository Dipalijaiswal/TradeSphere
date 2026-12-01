
import React from "react";

function Brokerage() {
  return (
    <div className="container my-5">
      <div className="row py-5 mt-4 border-top">
        <div className="col-12 col-md-8 p-4">
          <h3 className="fs-5 mb-4">
            Brokerage Calculator
          </h3>

          <ul
            className="text-muted"
            style={{
              textAlign: "left",
              lineHeight: "2",
              fontSize: "14px",
            }}
          >
            <li>
              Call & Trade and RMS auto-squareoff: Additional
              charges of ₹50 + GST per order.
            </li>

            <li>
              Digital contract notes will be sent via e-mail.
            </li>

            <li>
              Physical copies of contract notes, if required,
              shall be charged ₹20 per contract note.
              Courier charges apply.
            </li>

            <li>
              For NRI account (non-PIS), 0.5% or ₹100 per
              executed order for equity (whichever is lower).
            </li>

            <li>
              For NRI account (PIS), 0.5% or ₹200 per
              executed order for equity (whichever is lower).
            </li>

            <li>
              If the account is in debit balance, any order
              placed will be charged ₹40 per executed order
              instead of ₹20 per executed order.
            </li>
          </ul>
        </div>

        <div className="col-12 col-md-4 p-4">
          <h3 className="fs-5 mb-4">
            List of Charges
          </h3>

          <p className="text-muted">
            View the applicable charges for different trading
            and investment services.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Brokerage;
