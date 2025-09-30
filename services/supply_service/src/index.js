import "dotenv/config";
import express from "express";
import routes from "./routes.js";
import { mountSwagger } from "./swagger.js";

const app = express();

mountSwagger(app);

app.use(express.json());
app.use(routes);

app.get("/health", (_req, res) =>
{
    return res.json({ status: "ok" });
});

app.listen(process.env.PORT || 3002, () =>
{
    console.log(`supply_service on ${process.env.PORT || 3002}`);
});
