import React, { useEffect, useState } from "react";

import BuyActionWindow from "./BuyActionWindow";

const STORAGE_KEY = "tradesphere-paper-account";
const STARTING_BALANCE = 0;

const normalizeNumeric = (value, fallback = 0) => {
  const numericValue = Number(value);
  return Number.isFinite(numericValue) ? numericValue : fallback;
};

const createInitialPortfolio = () => ({
  balance: STARTING_BALANCE,
  deposits: 0,
  withdrawals: 0,
  holdings: {},
  orders: [],
  baseHoldingsLoaded: false,
});

const loadPortfolio = () => {
  try {
    const savedPortfolio = localStorage.getItem(STORAGE_KEY);
    if (!savedPortfolio) {
      return createInitialPortfolio();
    }

    const parsedPortfolio = JSON.parse(savedPortfolio);
    if (
      !parsedPortfolio ||
      typeof parsedPortfolio !== "object" ||
      Array.isArray(parsedPortfolio) ||
      !Array.isArray(parsedPortfolio.orders)
    ) {
      throw new Error("Saved paper account data is invalid.");
    }

    const holdings = Object.fromEntries(
      Object.entries(parsedPortfolio.holdings || {}).map(([symbol, holding]) => {
        const quantity = normalizeNumeric(
          holding?.quantity ?? holding,
          0
        );
        const averagePrice = normalizeNumeric(holding?.averagePrice ?? 0, 0);

        return [symbol, { quantity, averagePrice }];
      })
    );

    return {
      ...createInitialPortfolio(),
      ...parsedPortfolio,
      balance: normalizeNumeric(parsedPortfolio.balance, STARTING_BALANCE),
      deposits: normalizeNumeric(parsedPortfolio.deposits, 0),
      withdrawals: normalizeNumeric(parsedPortfolio.withdrawals, 0),
      holdings,
    };
  } catch (error) {
    console.error("Unable to load paper account:", error);
    return createInitialPortfolio();
  }
};

const GeneralContext = React.createContext({
  openOrderWindow: () => {},
  closeBuyWindow: () => {},
  submitOrder: () => {},
  addFunds: () => {},
  withdrawFunds: () => {},
  balance: STARTING_BALANCE,
  initialBalance: STARTING_BALANCE,
  holdings: {},
  orders: [],
  holdingsLoading: false,
  holdingsError: "",
});

export const GeneralContextProvider = (props) => {
  const [portfolio, setPortfolio] = useState(loadPortfolio);
  const [selectedStock, setSelectedStock] = useState(null);
  const [orderMode, setOrderMode] = useState("BUY");
  const [holdingsLoading, setHoldingsLoading] = useState(true);
  const [holdingsError, setHoldingsError] = useState("");

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(portfolio));
    } catch (error) {
      console.error("Unable to save paper account:", error);
    }
  }, [portfolio]);

  useEffect(() => {
    if (portfolio.baseHoldingsLoaded) {
      setHoldingsLoading(false);
      return undefined;
    }

    let isActive = true;

    fetch("http://localhost:3002/allHoldings")
      .then((response) => {
        if (!response.ok) {
          throw new Error(`Holdings request failed (${response.status}).`);
        }
        return response.json();
      })
      .then((startingHoldings) => {
        if (!Array.isArray(startingHoldings)) {
          throw new Error("The holdings response is invalid.");
        }
        if (!isActive) {
          return;
        }

        setPortfolio((currentPortfolio) => {
          if (currentPortfolio.baseHoldingsLoaded) {
            return currentPortfolio;
          }

          const combinedHoldings = { ...currentPortfolio.holdings };
          startingHoldings.forEach((stock) => {
            if (
              typeof stock.name !== "string" ||
              !Number.isFinite(Number(stock.qty)) ||
              !Number.isFinite(Number(stock.avg))
            ) {
              return;
            }

            const existingHolding = combinedHoldings[stock.name];
            if (!existingHolding) {
              combinedHoldings[stock.name] = {
                quantity: Number(stock.qty),
                averagePrice: Number(stock.avg),
              };
              return;
            }

            const quantity = existingHolding.quantity + Number(stock.qty);
            combinedHoldings[stock.name] = {
              quantity,
              averagePrice:
                quantity > 0
                  ? (existingHolding.quantity * existingHolding.averagePrice +
                      Number(stock.qty) * Number(stock.avg)) /
                    quantity
                  : 0,
            };
          });

          return {
            ...currentPortfolio,
            holdings: combinedHoldings,
            baseHoldingsLoaded: true,
          };
        });
        setHoldingsError("");
        setHoldingsLoading(false);
      })
      .catch((error) => {
        if (!isActive) {
          return;
        }
        console.error("Unable to load starting holdings:", error);
        setHoldingsError(
          "Could not load your existing holdings. Make sure the backend is running, then refresh."
        );
        setHoldingsLoading(false);
      });

    return () => {
      isActive = false;
    };
  }, [portfolio.baseHoldingsLoaded]);

  const handleOpenOrderWindow = (uid, mode, price) => {
    setSelectedStock({ uid, price });
    setOrderMode(mode);
  };

  const handleCloseBuyWindow = () => {
    setSelectedStock(null);
  };

  const handleSubmitOrder = ({ uid, quantity, price, mode }) => {
    const numericQuantity = Number(quantity);
    const numericPrice = Number(price);
    const total = numericQuantity * numericPrice;

    if (!Number.isInteger(numericQuantity) || numericQuantity <= 0) {
      throw new Error("Quantity must be a positive whole number.");
    }
    if (!Number.isFinite(numericPrice) || numericPrice <= 0) {
      throw new Error("Enter a price greater than zero.");
    }
    if (mode === "SELL" && holdingsLoading) {
      throw new Error("Loading your holdings. Please try again in a moment.");
    }
    if (mode === "SELL" && holdingsError) {
      throw new Error(holdingsError);
    }

    const currentHolding = portfolio.holdings[uid] || {
      quantity: 0,
      averagePrice: 0,
    };
    const currentQuantity = currentHolding.quantity;
    if (mode === "BUY" && total > portfolio.balance) {
      throw new Error("Insufficient virtual funds. Add funds and try again.");
    }
    if (mode === "SELL" && numericQuantity > currentQuantity) {
      throw new Error(`You only hold ${currentQuantity} ${uid} share(s).`);
    }

    const order = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
      name: uid,
      qty: numericQuantity,
      price: numericPrice,
      mode,
      placedAt: new Date().toISOString(),
    };
    const nextQuantity =
      mode === "BUY"
        ? currentQuantity + numericQuantity
        : currentQuantity - numericQuantity;
    const nextAveragePrice =
      mode === "BUY"
        ? (currentHolding.quantity * currentHolding.averagePrice + total) /
          nextQuantity
        : currentHolding.averagePrice;

    setPortfolio((currentPortfolio) => {
      const holdings = { ...currentPortfolio.holdings };
      if (nextQuantity > 0) {
        holdings[uid] = {
          quantity: nextQuantity,
          averagePrice: nextAveragePrice,
        };
      } else {
        delete holdings[uid];
      }

      return {
        ...currentPortfolio,
        balance:
          mode === "BUY"
            ? currentPortfolio.balance - total
            : currentPortfolio.balance + total,
        holdings,
        orders: [order, ...currentPortfolio.orders],
      };
    });

    handleCloseBuyWindow();
  };

  const handleAddFunds = (amount) => {
    const numericAmount = Number(amount);
    if (!Number.isFinite(numericAmount) || numericAmount <= 0) {
      throw new Error("Enter an amount greater than zero.");
    }
    setPortfolio((currentPortfolio) => ({
      ...currentPortfolio,
      balance: currentPortfolio.balance + numericAmount,
      deposits: currentPortfolio.deposits + numericAmount,
    }));
  };

  const handleWithdrawFunds = (amount) => {
    const numericAmount = Number(amount);
    if (!Number.isFinite(numericAmount) || numericAmount <= 0) {
      throw new Error("Enter an amount greater than zero.");
    }
    if (numericAmount > portfolio.balance) {
      throw new Error("Withdrawal exceeds your available virtual funds.");
    }
    setPortfolio((currentPortfolio) => ({
      ...currentPortfolio,
      balance: currentPortfolio.balance - numericAmount,
      withdrawals: currentPortfolio.withdrawals + numericAmount,
    }));
  };

  const usedMargin = Object.values(portfolio.holdings || {}).reduce(
    (total, holding) => {
      const quantity = normalizeNumeric(holding?.quantity ?? 0, 0);
      const averagePrice = normalizeNumeric(holding?.averagePrice ?? 0, 0);

      return total + quantity * averagePrice;
    },
    0
  );

  return (
    <GeneralContext.Provider
      value={{
        openOrderWindow: handleOpenOrderWindow,
        closeBuyWindow: handleCloseBuyWindow,
        submitOrder: handleSubmitOrder,
        addFunds: handleAddFunds,
        withdrawFunds: handleWithdrawFunds,
        balance: portfolio.balance,
        initialBalance: STARTING_BALANCE,
        deposits: portfolio.deposits,
        withdrawals: portfolio.withdrawals,
        usedMargin,
        holdings: portfolio.holdings,
        orders: portfolio.orders,
        holdingsLoading,
        holdingsError,
      }}
    >
      {props.children}
      {selectedStock && (
        <BuyActionWindow
          uid={selectedStock.uid}
          price={selectedStock.price}
          mode={orderMode}
        />
      )}
    </GeneralContext.Provider>
  );
};

export default GeneralContext;
