const express = require("express");
const orderRoutes = require("./routes/orderRoutes");
const loggerMiddleware = require("./middlewares/loggerMiddleware");

const app = express();

app.use(express.json());

app.use(loggerMiddleware);

app.get("/", (req, res) => {
  res.send("Orders API is running");
});

app.use("/api/orders", orderRoutes);

app.get("/api/secret", (req, res) => {
  res.json({ message: "Secret orders route!" });
});

app.listen(3000, () =>
  console.log("Server running on http://localhost:3000")
);
