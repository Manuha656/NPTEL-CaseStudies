import express from "express";
import transferRoutes from "./routes/transfer";
import { errorHandler } from "./middleware/errorHandler";

const app = express();
app.use(express.json());

app.use("/", transferRoutes);
app.use(errorHandler);

app.listen(3000, () => {
  console.log("FreshMart API running on port 3000");
});
