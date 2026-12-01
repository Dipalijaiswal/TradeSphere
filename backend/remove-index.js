require("dotenv").config();

const mongoose = require("mongoose");

async function removeOldIndex() {
  try {
    await mongoose.connect(process.env.MONGO_URL);

    console.log("MongoDB connected!");

    await mongoose.connection
      .collection("users")
      .dropIndex("username_1");

    console.log("Old username index removed successfully!");

    const indexes = await mongoose.connection
      .collection("users")
      .indexes();

    console.log("Current indexes:", indexes);
  } catch (error) {
    console.error("Error:", error.message);
  } finally {
    await mongoose.disconnect();
  }
}

removeOldIndex();