
import React from "react";

function Education() {
  return (
    <div className="container py-5 mt-5 mb-5">
      <div className="row align-items-center">

        {/* Left Side - Education Image */}
        <div className="col-lg-6 col-md-6 col-12 text-center mb-4">
          <img
            src="/media/images/education.svg"
            alt="Zerodha Varsity market education"
            className="img-fluid"
            style={{
              width: "75%",
              maxWidth: "450px"
            }}
          />
        </div>

        {/* Right Side - Education Information */}
        <div className="col-lg-6 col-md-6 col-12">

          <h1 className="fs-2 mb-4">
            Free and open market education
          </h1>

          {/* Varsity */}
          <p className="text-muted">
            Varsity, the largest online stock market education book
            in the world covering everything from the basics to
            advanced trading.
          </p>

          <a
            href="https://zerodha.com/varsity/"
            target="_blank"
            rel="noreferrer"
            className="text-decoration-none"
          >
            Varsity →
          </a>

          {/* TradingQ&A */}
          <p className="text-muted mt-5">
            TradingQ&A, the most active trading and investment
            community in India for all your market related queries.
          </p>

          <a
            href="https://tradingqna.com/"
            target="_blank"
            rel="noreferrer"
            className="text-decoration-none"
          >
            TradingQ&A →
          </a>

        </div>
      </div>
    </div>
  );
}

export default Education;
