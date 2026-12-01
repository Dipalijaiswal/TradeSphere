import React, { useState, useContext } from "react";

import GeneralContext from "./GeneralContext";

import { Tooltip, Grow } from "@mui/material";

import {
  BarChartOutlined,
  KeyboardArrowDown,
  KeyboardArrowUp,
  MoreHoriz,
} from "@mui/icons-material";

import { watchlist } from "../data/data";
import { DoughnutChart } from "./DoughnoutChart";

const labels = watchlist.map((subArray) => subArray["name"]);

const WatchList = () => {
  const { holdings } = useContext(GeneralContext);
  const [analyticsStock, setAnalyticsStock] = useState(null);

  const data = {
    labels,
    datasets: [
      {
        label: "Price",
        data: watchlist.map((stock) => stock.price),
        backgroundColor: [
          "rgba(255, 99, 132, 0.5)",
          "rgba(54, 162, 235, 0.5)",
          "rgba(255, 206, 86, 0.5)",
          "rgba(75, 192, 192, 0.5)",
          "rgba(153, 102, 255, 0.5)",
          "rgba(255, 159, 64, 0.5)",
        ],
        borderColor: [
          "rgba(255, 99, 132, 1)",
          "rgba(54, 162, 235, 1)",
          "rgba(255, 206, 86, 1)",
          "rgba(75, 192, 192, 1)",
          "rgba(153, 102, 255, 1)",
          "rgba(255, 159, 64, 1)",
        ],
        borderWidth: 1,
      },
    ],
  };

  // export const data = {
  //   labels: ["Red", "Blue", "Yellow", "Green", "Purple", "Orange"],
  // datasets: [
  //   {
  //     label: "# of Votes",
  //     data: [12, 19, 3, 5, 2, 3],
  //     backgroundColor: [
  //       "rgba(255, 99, 132, 0.2)",
  //       "rgba(54, 162, 235, 0.2)",
  //       "rgba(255, 206, 86, 0.2)",
  //       "rgba(75, 192, 192, 0.2)",
  //       "rgba(153, 102, 255, 0.2)",
  //       "rgba(255, 159, 64, 0.2)",
  //     ],
  //     borderColor: [
  //       "rgba(255, 99, 132, 1)",
  //       "rgba(54, 162, 235, 1)",
  //       "rgba(255, 206, 86, 1)",
  //       "rgba(75, 192, 192, 1)",
  //       "rgba(153, 102, 255, 1)",
  //       "rgba(255, 159, 64, 1)",
  //     ],
  //     borderWidth: 1,
  //   },
  // ],
  // };

  return (
    <div className="watchlist-container">
      <div className="search-container">
        <input
          type="text"
          name="search"
          id="search"
          placeholder="Search eg:infy, bse, nifty fut weekly, gold mcx"
          className="search"
        />
        <span className="counts"> {watchlist.length} / 50</span>
      </div>

      <ul className="list">
        {watchlist.map((stock, index) => {
          return (
            <WatchListItem
              stock={stock}
              key={index}
              onShowAnalytics={() =>
                setAnalyticsStock({
                  ...stock,
                  holding: holdings[stock.name] || null,
                })
              }
            />
          );
        })}
      </ul>

      <DoughnutChart data={data} />
      {analyticsStock && (
        <AnalyticsPanel
          stock={analyticsStock}
          onClose={() => setAnalyticsStock(null)}
        />
      )}
    </div>
  );
};

export default WatchList;

const WatchListItem = ({ stock, onShowAnalytics }) => {
  const [showWatchlistActions, setShowWatchlistActions] = useState(false);
  const [showMoreMenu, setShowMoreMenu] = useState(false);
  const generalContext = useContext(GeneralContext);

  const handleMouseEnter = () => {
    setShowWatchlistActions(true);
  };

  const handleMouseLeave = () => {
    if (!showMoreMenu) {
      setShowWatchlistActions(false);
    }
  };

  const handleBuyClick = () => {
    setShowMoreMenu(false);
    generalContext.openOrderWindow(stock.name, "BUY", stock.price);
  };

  const handleSellClick = () => {
    setShowMoreMenu(false);
    generalContext.openOrderWindow(stock.name, "SELL", stock.price);
  };

  const handleAnalyticsClick = () => {
    setShowMoreMenu(false);
    onShowAnalytics();
  };

  return (
    <li
      className={showMoreMenu ? "has-more-menu" : ""}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <div className="item">
        <p className={stock.isDown ? "down" : "up"}>{stock.name}</p>
        <div className="itemInfo">
          <span className="percent">{stock.percent}</span>
          {stock.isDown ? (
            <KeyboardArrowDown className="down" />
          ) : (
            <KeyboardArrowUp className="down" />
          )}
          <span className="price">{stock.price}</span>
        </div>
      </div>
      {showWatchlistActions && (
        <WatchListActions
          onBuy={handleBuyClick}
          onSell={handleSellClick}
          onAnalytics={handleAnalyticsClick}
          onMore={() => setShowMoreMenu((isOpen) => !isOpen)}
          showMore={showMoreMenu}
        />
      )}
      {showMoreMenu && (
        <div className="watchlist-more-menu" role="menu">
          <button
            type="button"
            role="menuitem"
            onClick={handleAnalyticsClick}
          >
            View analytics
          </button>
          <button type="button" role="menuitem" onClick={handleBuyClick}>
            Buy {stock.name}
          </button>
          <button type="button" role="menuitem" onClick={handleSellClick}>
            Sell {stock.name}
          </button>
        </div>
      )}
    </li>
  );
};

const WatchListActions = ({ onBuy, onSell, onAnalytics, onMore, showMore }) => {
  return (
    <span className="actions">
      <span>
        <Tooltip title="Buy (B)" placement="top" arrow TransitionComponent={Grow}>
          <button type="button" className="buy" onClick={onBuy}>
            Buy
          </button>
        </Tooltip>
        <Tooltip title="Sell (S)" placement="top" arrow TransitionComponent={Grow}>
          <button type="button" className="sell" onClick={onSell}>
            Sell
          </button>
        </Tooltip>
        <Tooltip title="Analytics (A)" placement="top" arrow TransitionComponent={Grow}>
          <button
            type="button"
            className="action"
            aria-label="View analytics"
            onClick={onAnalytics}
          >
            <BarChartOutlined className="icon" />
          </button>
        </Tooltip>
        <Tooltip title="More" placement="top" arrow TransitionComponent={Grow}>
          <button
            type="button"
            className="action"
            aria-label="More actions"
            aria-expanded={showMore}
            onClick={onMore}
          >
            <MoreHoriz className="icon" />
          </button>
        </Tooltip>
      </span>
    </span>
  );
};

const AnalyticsPanel = ({ stock, onClose }) => (
  <div
    className="analytics-backdrop"
    onClick={onClose}
    onKeyDown={(event) => {
      if (event.key === "Escape") {
        onClose();
      }
    }}
  >
    <section
      className="analytics-panel"
      role="dialog"
      aria-modal="true"
      aria-labelledby="analytics-heading"
      onClick={(event) => event.stopPropagation()}
    >
      <button
        type="button"
        className="analytics-close"
        aria-label="Close analytics"
        onClick={onClose}
      >
        ×
      </button>
      <p className="analytics-label">PAPER-TRADING SNAPSHOT</p>
      <h2 id="analytics-heading">{stock.name} analytics</h2>
      <div className="analytics-stat">
        <span>Last displayed price</span>
        <strong>₹{stock.price.toFixed(2)}</strong>
      </div>
      <div className="analytics-stat">
        <span>Day change</span>
        <strong className={stock.isDown ? "loss" : "profit"}>
          {stock.percent}
        </strong>
      </div>
      <div className="analytics-stat">
        <span>Your paper position</span>
        <strong>{stock.holding?.quantity || 0} shares</strong>
      </div>
      {stock.holding?.quantity > 0 && (
        <div className="analytics-stat">
          <span>Average cost</span>
          <strong>₹{stock.holding.averagePrice.toFixed(2)}</strong>
        </div>
      )}
      <p className="analytics-note">
        Prices shown are sample data and are not live market quotes.
      </p>
    </section>
  </div>
);
