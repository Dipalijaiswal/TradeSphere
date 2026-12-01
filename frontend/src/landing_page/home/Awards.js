
import React from "react";

function Awards() {
  return (
    <div className="container mt-5 mb-5">
      <div className="row align-items-center">

        {/* Left Side - Awards Image */}
        <div className="col-lg-5 col-md-6 col-12 p-4">
          <div className="text-center">
            <img
              src="/media/images/largestBroker.svg"
              alt="Zerodha awards and achievements"
              className="img-fluid"
              style={{
                width: "100%",
                maxWidth: "450px",
                height: "auto"
              }}
            />
          </div>
        </div>

        {/* Right Side - Company Information */}
        <div className="col-lg-7 col-md-6 col-12 p-4">

          <h1 className="mb-4">
            Largest stock broker in India
          </h1>

          <p className="mb-4">
            2+ million Zerodha clients contribute to over 15% of all retail
            order volumes in India daily by trading and investing in:
          </p>

          {/* Investment Categories */}
          <div className="row">

            <div className="col-md-6 col-12">
              <ul>
                <li className="mb-3">
                  Futures and Options
                </li>
                <li className="mb-3">
                  Commodity derivatives
                </li>
                <li className="mb-3">
                  Currency derivatives
                </li>
              </ul>
            </div>

            <div className="col-md-6 col-12">
              <ul>
                <li className="mb-3">
                  Stocks & IPOs
                </li>
                <li className="mb-3">
                  Direct mutual funds
                </li>
                <li className="mb-3">
                  Bonds and Govt. Securities
                </li>
              </ul>
            </div>

          </div>

          {/* Press Logos */}
          <div className="mt-4">
            <img
              src="/media/images/pressLogos.png"
              alt="Zerodha press coverage"
              className="img-fluid"
              style={{ width: "100%", maxWidth: "600px" }}
            />
          </div>

        </div>
      </div>
    </div>
  );
}

export default Awards;
