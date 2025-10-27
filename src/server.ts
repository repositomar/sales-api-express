import dotenv from "dotenv";
import app from "./app";
import { AppDataSource } from "./config/data-source";
dotenv.config({ quiet: true });

const port = process.env.PORT || 3000;

AppDataSource.initialize()
  .then(() => {
    console.log("Data Source has been initialized!");

    app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});
  })
  .catch((err) => {
    console.error("Error during Data Source initialization:", err);
  });

