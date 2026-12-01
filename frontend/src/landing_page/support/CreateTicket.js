
import React from "react";

function CreateTicket() {
  const topics = [
    {
      title: "Account Opening",
      icon: "fa-user-plus",
      links: [
        "Online Account Opening",
        "Offline Account Opening",
        "Company, Partnership and HUF Account",
        "NRI Account Opening",
        "Charges at Zerodha",
        "Getting Started",
      ],
    },
    {
      title: "Your Zerodha Account",
      icon: "fa-user",
      links: [
        "Login Credentials",
        "Account Modification",
        "Client Master Report",
        "Nomination",
        "Account Closure",
        "Profile Details",
      ],
    },
    {
      title: "Kite",
      icon: "fa-chart-line",
      links: [
        "Kite User Manual",
        "Orders and Trades",
        "Charts and Indicators",
        "Watchlist",
        "Positions and Holdings",
        "Kite Features",
      ],
    },
    {
      title: "Funds",
      icon: "fa-money-bill",
      links: [
        "Add Funds",
        "Withdraw Funds",
        "Payment Methods",
        "Fund Transfer",
        "Withdrawal Status",
        "Charges",
      ],
    },
    {
      title: "Console",
      icon: "fa-desktop",
      links: [
        "Console Dashboard",
        "Reports",
        "Tax P&L",
        "Portfolio",
        "Tradebook",
        "Account Statements",
      ],
    },
    {
      title: "Trading and Markets",
      icon: "fa-exchange",
      links: [
        "Equity",
        "Intraday Trading",
        "Futures and Options",
        "Mutual Funds",
        "IPO",
        "Market Timings",
      ],
    },
  ];

  return (
    <div className="container py-5">
      <h2 className="fs-2 mb-4">
        To create a ticket, select a relevant topic
      </h2>

      <div className="row">
        {topics.map((topic, index) => (
          <div
            className="col-12 col-md-6 col-lg-4 mb-4"
            key={index}
          >
            <div className="border rounded p-4 h-100">
              <h4 className="mb-3">
                <i className={`fa ${topic.icon} me-2`}></i>
                {topic.title}
              </h4>

              {topic.links.map((link, linkIndex) => (
                <div key={linkIndex} className="mb-2">
                  <span className="text-decoration-none text-secondary">
                    {link}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default CreateTicket;
