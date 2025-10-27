import express from "express";
import { itemRoutes } from "./modules/items/routes";
import { saleRoutes } from "./modules/sales/routes";

const app = express();
app.use(express.json());

app.get("/health", (req, res) => {
  res.send("Hello, World!");
});

app.use('/api/items', itemRoutes);
app.use('/api/sales', saleRoutes);


export default app;
