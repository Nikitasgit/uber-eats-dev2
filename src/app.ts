import express from "express";
import { ApiRoute } from "./routes";
import {
  JsonApiResponseMiddleware,
  errorHandlerMiddleware,
} from "./middlewares";
import swaggerUi from "swagger-ui-express";
import swaggerJSDoc from "swagger-jsdoc";
import swaggerOptions from "../docs/swagger.config";

const app = express();
const swaggerSpec = swaggerJSDoc(swaggerOptions);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(JsonApiResponseMiddleware);
app.use("/api", ApiRoute);
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.use(errorHandlerMiddleware);
app.listen(8000, () => {
  console.log("Server is running on port 8000");
});
