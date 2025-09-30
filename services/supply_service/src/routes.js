import { Router } from "express";
import { ensureAuth } from "./middleware/auth.js";
import * as sup from "./controllers/suppliers.controller.js";
import * as prd from "./controllers/products.controller.js";
import * as dlv from "./controllers/deliveries.controller.js";

const router = Router();

router.use(ensureAuth);

// Suppliers
router.post("/suppliers", sup.createSupplier);
router.get("/suppliers", sup.listSuppliers);
router.get("/suppliers/:id", sup.getSupplier);
router.patch("/suppliers/:id", sup.updateSupplier);
router.delete("/suppliers/:id", sup.deleteSupplier);

// Products
router.post("/products", prd.createProduct);
router.get("/products", prd.listProducts);
router.get("/products/:id", prd.getProduct);
router.patch("/products/:id", prd.updateProduct);
router.delete("/products/:id", prd.deleteProduct);

// Deliveries
router.post("/deliveries", dlv.createDelivery);
router.get("/deliveries", dlv.listDeliveries);

export default router;