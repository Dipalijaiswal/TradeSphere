
import React from "react";

function Team() {
  return (
    <div className="container my-5">
      <div className="row py-4 border-top">
        <div className="col-12">
          <h1 className="text-center">People</h1>
        </div>
      </div>

      <div
        className="row align-items-center text-muted py-4"
        style={{ lineHeight: "1.8", fontSize: "1.1rem" }}
      >
        <div className="col-12 col-md-5 text-center mb-4 mb-md-0">
          <img
            src="/media/images/nithinKamath.jpg"
            alt="Nithin Kamath"
            className="img-fluid rounded-circle"
            style={{
              width: "220px",
              height: "220px",
              objectFit: "cover",
            }}
          />

          <h4 className="mt-4">Nithin Kamath</h4>
          <h6>Founder, CEO</h6>
        </div>

        <div className="col-12 col-md-7 px-3 px-md-5">
          <p>
            Nithin bootstrapped and founded Zerodha in 2010 to
            overcome the hurdles he faced during his decade-long
            stint as a trader. Today, Zerodha has changed the
            landscape of the Indian broking industry.
          </p>

          <p>
            He is a member of the SEBI Secondary Market Advisory
            Committee (SMAC) and the Market Data Advisory
            Committee (MDAC).
          </p>

          <p>Playing basketball is his zen.</p>

          <p>
            Connect on{" "}
            <a
              href="https://nithinkamath.me/"
              target="_blank"
              rel="noreferrer"
              className="text-decoration-none"
            >
              Homepage
            </a>
            {" / "}
            <a
              href="https://tradingqna.com/"
              target="_blank"
              rel="noreferrer"
              className="text-decoration-none"
            >
              TradingQnA
            </a>
            {" / "}
            <a
              href="https://twitter.com/Nithin0dha"
              target="_blank"
              rel="noreferrer"
              className="text-decoration-none"
            >
              Twitter
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Team;
