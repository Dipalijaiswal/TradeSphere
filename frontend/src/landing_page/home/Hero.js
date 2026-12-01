
import React from "react";

function Hero() {
  return (
    <div className="container p-5 mb-5">
      <div className="row text-center">

        {/* Hero Image */}
        <div className="col-12">
          <img
            src="/media/images/homeHero.png"
            alt="Zerodha trading platform"
            className="img-fluid mb-5"
          />
        </div>

        {/* Main Heading */}
        <div className="col-12">
          <h1 className="mt-3">
            Invest in everything
          </h1>

          <p className="fs-5 text-muted">
            Online platform to invest in stocks, derivatives,
            mutual funds, and more
          </p>

          {/* Signup Button */}
          <a
            href="/signup"
            className="btn btn-primary btn-lg mt-3"
          >
            Signup Now
          </a>
        </div>

      </div>
    </div>
  );
}

export default Hero;
