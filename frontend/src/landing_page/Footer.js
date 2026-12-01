
import React from "react";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container border-top pt-5 pb-4">

        <div className="row gy-4">

          <div className="col-12 col-md-3">
            <Link to="/">
              <img
                src="/media/images/logo.svg"
                alt="Zerodha Logo"
                style={{ width: "180px", maxWidth: "100%" }}
              />
            </Link>

            <p className="text-muted mt-3">
              © 2010 - 2024, Not Zerodha Broking Ltd.
              All rights reserved.
            </p>
          </div>

          <div className="col-6 col-md-3">
            <h5>Company</h5>
            <ul className="list-unstyled">
              <li><Link to="/about">About</Link></li>
              <li><Link to="/product">Products</Link></li>
              <li><Link to="/pricing">Pricing</Link></li>
              <li><a href="https://zerodha.com/">Referral programme</a></li>
              <li><a href="https://zerodha.com/careers/">Careers</a></li>
              <li><a href="https://zerodha.tech/">Zerodha.tech</a></li>
              <li><a href="https://zerodha.com/">Press &amp; media</a></li>
              <li><a href="https://zerodha.com/">Zerodha cares (CSR)</a></li>
            </ul>
          </div>

          <div className="col-6 col-md-3">
            <h5>Support</h5>
            <ul className="list-unstyled">
              <li><Link to="/support">Contact</Link></li>
              <li><a href="https://support.zerodha.com/">Support portal</a></li>
              <li><a href="https://zerodha.com/">Z-Connect blog</a></li>
              <li><a href="https://zerodha.com/">List of charges</a></li>
              <li><a href="https://zerodha.com/">Downloads &amp; resources</a></li>
            </ul>
          </div>

          <div className="col-6 col-md-3">
            <h5>Account</h5>
            <ul className="list-unstyled">
              <li><Link to="/signup">Open an account</Link></li>
              <li><a href="https://zerodha.com/">Fund transfer</a></li>
              <li><a href="https://zerodha.com/">60 day challenge</a></li>
            </ul>
          </div>

        </div>

        <div className="mt-4 text-muted legal-text">
          <p>
            Zerodha Broking Ltd.: Member of NSE &amp; BSE – SEBI Registration
            no.: INZ000031633. CDSL: Depository services through Zerodha
            Securities Pvt. Ltd. – SEBI Registration no.: IN-DP-100-2015.
            Commodity Trading through Zerodha Commodities Pvt. Ltd. MCX:
            46025 – SEBI Registration no.: INZ000038238. Registered Address:
            Zerodha Broking Ltd., #153/154, 4th Cross, Dollars Colony,
            Opp. Clarence Public School, J.P Nagar 4th Phase, Bengaluru -
            560078, Karnataka, India.
          </p>

          <p>
            For complaints pertaining to securities broking, please write to
            complaints@zerodha.com. For DP-related queries, write to
            dp@zerodha.com. Please carefully read the Risk Disclosure
            Document as prescribed by SEBI.
          </p>

          <p>
            Procedure to file a complaint on SEBI SCORES: Register on the
            SCORES portal. Benefits include effective communication and
            speedy redressal of grievances.
          </p>

          <p>
            Investments in securities markets are subject to market risks.
            Read all related documents carefully before investing.
          </p>

          <p>
            Prevent unauthorised transactions in your account. Update your
            mobile number and email ID with your stock broker. Receive
            transaction information directly from the Exchange. KYC is a
            one-time exercise when dealing with a SEBI-registered intermediary.
            We do not give stock tips or authorise anyone to trade on behalf
            of others.
          </p>
        </div>

      </div>
    </footer>
  );
}

export default Footer;
