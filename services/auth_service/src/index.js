import "dotenv/config";
import express from "express";
import routes from "./routes.js";
import { mountSwagger } from "./swagger.js";

const app = express();

app.use(express.json());
app.use(routes);

mountSwagger(app);

app.get("/health", (_req, res) =>
{
    return res.json({ status: "ok" });
});

app.listen(process.env.PORT || 3001, () =>
{
    console.log(`auth_service on ${process.env.PORT || 3001}`);
});
