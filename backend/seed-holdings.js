
require("dotenv").config();

const mongoose = require("mongoose");
const { HoldingsModel } = require("./model/HoldingsModel");

const sampleHoldings = [
  { name: "INFY", qty: 10, avg: 1400, price: 1555.45, net: "+11.10%", day: "-1.60%" },
  { name: "ONGC", qty: 20, avg: 120, price: 116.80, net: "-2.67%", day: "-0.09%" },
  { name: "TCS", qty: 5, avg: 3000, price: 3194.80, net: "+6.49%", day: "-0.25%" },
  { name: "KPITTECH", qty: 8, avg: 250, price: 266.45, net: "+6.58%", day: "+3.54%" },
  { name: "QUICKHEAL", qty: 15, avg: 320, price: 308.55, net: "-3.58%", day: "-0.15%" },
  { name: "WIPRO", qty: 12, avg: 550, price: 577.75, net: "+5.04%", day: "+0.32%" },
  { name: "M&M", qty: 4, avg: 750, price: 779.80, net: "+3.97%", day: "-0.01%" },
  { name: "RELIANCE", qty: 6, avg: 2000, price: 2112.40, net: "+5.62%", day: "+1.44%" },
  { name: "HUL", qty: 10, avg: 500, price: 512.40, net: "+2.48%", day: "+1.04%" }
];

async function seedHoldings() {
  try {
    await mongoose.connect(process.env.MONGO_URL);
    console.log("MongoDB connected!");

    const existingCount = await HoldingsModel.countDocuments();

    if (existingCount > 0) {
      console.log(`Holdings already exist: ${existingCount}. No data inserted.`);
      return;
    }

    await HoldingsModel.insertMany(sampleHoldings);

    console.log(`${sampleHoldings.length} sample holdings inserted successfully!`);
  } catch (error) {
    console.error("Error:", error.message);
  } finally {
    await mongoose.disconnect();
  }
}

seedHoldings();
