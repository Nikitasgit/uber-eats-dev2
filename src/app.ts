import express from "express";
import { ApiRoute } from "./routes";
import {
  JsonApiResponseMiddleware,
  errorHandlerMiddleware,
} from "./middlewares";

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(JsonApiResponseMiddleware);
app.use("/api", ApiRoute);

app.use(errorHandlerMiddleware);
app.listen(8000, () => {
  console.log("Server is running on port 8000");
});
