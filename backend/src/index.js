import dotenv from "dotenv";
import connectDb from "./config/database.js";
import app from "./app.js";

// Commands:
// 1) Install deps: npm install
// 2) Start dev server: npm run dev
// 3) Start prod server: npm start
dotenv.config({
  path: "./.env",
});

const startServer = async () => {
  try {
    await connectDb();
    app.on("error", (error) => {
      console.log("ERROR", error);
      throw error;
    });
    app.listen(process.env.PORT || 8000, () => {
      console.log(`server is running on port: ${process.env.PORT}`);
    });
  } catch (error) {
    console.log("MongoDB connection failed !!!", error);
  }
};

startServer();
