import { Router } from "express";
import { getName } from "../controllers/index.controller.ts";

// Create a router.
const router = Router();

// Default route to check if auth/demo routes are accessible.
router.get("/", (_, res) => {
  res.status(200).send({ data: "Default Route" });
});

// Example Route
router.get("/getName", getName);

export default router;
