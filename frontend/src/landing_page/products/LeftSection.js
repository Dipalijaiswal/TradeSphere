
import React from "react";

function LeftSection({
  imageURL,
  productName,
  productDesription,
  tryDemo,
  learnMore,
  googlePlay,
  appStore,
}) {
  return (
    <section className="container my-5 py-4">
      <div className="row align-items-center g-4">

        {/* Product Image */}
        <div className="col-12 col-md-6 text-center">
          <img
            src={imageURL}
            alt={productName}
            className="img-fluid"
            style={{
              maxWidth: "100%",
              height: "auto",
              objectFit: "contain",
            }}
          />
        </div>

        {/* Product Details */}
        <div className="col-12 col-md-6 px-md-5">
          <h1 className="mb-4">{productName}</h1>

          <p className="text-muted lh-lg">
            {productDesription}
          </p>

          <div className="d-flex flex-wrap gap-4 mt-4">
            {tryDemo && (
              <a
                href={tryDemo}
                className="text-decoration-none"
              >
                Try Demo →
              </a>
            )}

            {learnMore && (
              <a
                href={learnMore}
                className="text-decoration-none"
              >
                Learn More →
              </a>
            )}
          </div>

          {/* App Download Badges */}
          <div className="d-flex flex-wrap align-items-center gap-3 mt-4">
            {googlePlay && (
              <a href={googlePlay}>
                <img
                  src="/media/images/googlePlayBadge.svg"
                  alt="Get it on Google Play"
                  style={{ maxWidth: "150px", width: "100%" }}
                />
              </a>
            )}

            {appStore && (
              <a href={appStore}>
                <img
                  src="/media/images/appstoreBadge.svg"
                  alt="Download on the App Store"
                  style={{ maxWidth: "150px", width: "100%" }}
                />
              </a>
            )}
          </div>
        </div>

      </div>
    </section>
  );
}

export default LeftSection;
