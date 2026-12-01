
import React from "react";

function RightSection({
  imageURL,
  productName,
  productDesription,
  learnMore,
}) {
  return (
    <section className="container my-5 py-4">
      <div className="row align-items-center g-4">

        {/* Product Details */}
        <div className="col-12 col-md-6 px-md-5 order-2 order-md-1">
          <h1 className="mb-4">{productName}</h1>

          <p className="text-muted lh-lg">
            {productDesription}
          </p>

          {learnMore && (
            <a
              href={learnMore}
              className="text-decoration-none"
            >
              Learn More →
            </a>
          )}
        </div>

        {/* Product Image */}
        <div className="col-12 col-md-6 text-center order-1 order-md-2">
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

      </div>
    </section>
  );
}

export default RightSection;
