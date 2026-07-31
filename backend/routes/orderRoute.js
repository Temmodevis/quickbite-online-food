import express from "express";
import authMiddleware from "../middleware/auth.js";
import { placeOrder, verifyOrder, userOrders, listOrders, updateStatus } from "../controllers/orderController.js";

const orderRouter = express.Router();

orderRouter.post("/place", authMiddleware, placeOrder);
orderRouter.post("/verify", verifyOrder); // Assuming you have a verifyOrder function in your orderController.js
orderRouter.post("/userorders", authMiddleware, userOrders); // Assuming you have a userOrders function in your orderController.js
orderRouter.get("/list", listOrders); // Assuming you have a listOrders function in your orderController.js
orderRouter.post("/status", updateStatus); // Assuming you have an updateStatus function in your orderController.js

export default orderRouter; 