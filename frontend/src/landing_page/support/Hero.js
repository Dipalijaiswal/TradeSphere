
import React from "react";

function Hero() {
  return (
    <section className="container-fluid" id="supportHero">
      <div className="container py-5" id="supportWrapper">
        <div className="d-flex justify-content-between align-items-center gap-3 flex-wrap">
          <h4 className="mb-0">Support Portal</h4>
          <a href="/support" className="text-white">
            Track Tickets
          </a>
        </div>

        <div className="row g-4 mt-4">
          <div className="col-12 col-md-6">
            <h1 className="fs-3 mb-4">
              Search for an answer or browse help topics to create a ticket
            </h1>

            <input
              type="text"
              className="form-control mb-4"
              placeholder="Eg. how do I activate F&O"
            />

            <div className="d-flex flex-wrap gap-3">
              <a href="/support" className="text-white">Track account opening</a>
              <a href="/support" className="text-white">Track segment activation</a>
              <a href="/support" className="text-white">Intraday margins</a>
              <a href="/support" className="text-white">Kite user manual</a>
            </div>
          </div>

          <div className="col-12 col-md-6">
            <h1 className="fs-3 mb-4">Featured</h1>
            <ol>
              <li className="mb-3">
                <a href="/support" className="text-white">
                  Current Takeovers and Delisting - January 2024
                </a>
              </li>
              <li>
                <a href="/support" className="text-white">
                  Latest Intraday leverages - MIS & CO
                </a>
              </li>
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
