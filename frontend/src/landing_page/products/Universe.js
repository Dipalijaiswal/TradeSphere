
import React from "react";
import { Link } from "react-router-dom";

function Universe() {
  const platforms = [
    {
      name: "Smallcase",
      image: "/media/images/smallcaseLogo.png",
      description: "Thematic investment platform",
    },
    {
      name: "Streak",
      image: "/media/images/streakLogo.png",
      description: "Algo trading platform",
    },
    {
      name: "Sensibull",
      image: "/media/images/sensibullLogo.svg",
      description: "Options trading platform",
    },
    {
      name: "GoldenPi",
      image: "/media/images/goldenpiLogo.png",
      description: "Online bond investment platform",
    },
    {
      name: "Ditto",
      image: "/media/images/dittoLogo.png",
      description: "Insurance advisory platform",
    },
    {
      name: "Zerodha Fund House",
      image: "/media/images/zerodhaFundhouse.png",
      description: "Mutual fund investment platform",
    },
  ];

  return (
    <section className="container my-5 py-5">
      <div className="row text-center">

        {/* Heading */}
        <div className="col-12 mb-5">
          <h1 className="mb-3">The Zerodha Universe</h1>

          <p className="text-muted">
            Extend your trading and investment experience even
            further with our partner platforms.
          </p>
        </div>

        {/* Platform Cards */}
        {platforms.map((platform) => (
          <div
            className="col-12 col-sm-6 col-lg-4 mb-4"
            key={platform.name}
          >
            <div className="h-100 p-4">
              <img
                src={platform.image}
                alt={platform.name}
                className="img-fluid mb-3"
                style={{
                  maxWidth: "200px",
                  width: "100%",
                  maxHeight: "65px",
                  objectFit: "contain",
                }}
              />

              <p className="text-muted">
                {platform.description}
              </p>
            </div>
          </div>
        ))}

        {/* Signup Button */}
        <div className="col-12 mt-4">
          <Link
            to="/signup"
            className="btn btn-primary btn-lg px-5"
          >
            Signup Now
          </Link>
        </div>

      </div>
    </section>
  );
}

export default Universe;
