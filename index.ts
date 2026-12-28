import http from "node:http";
import express, { Request, Response } from "express";
import dotenv from "dotenv";
import helmet from "helmet";
import cors, { CorsOptions } from "cors";
import { rateLimit } from "express-rate-limit";

dotenv.config({ quiet: true });

// Importing Routes ----------------------------------------------------------------------------------------------

import router from "./routes/index.routes.ts";

// Initializing Server -------------------------------------------------------------------------------------------

const app = express();
const server = http.createServer(app);
const PORT = Number(process.env.PORT) || 4000;

// Using Middleware -------------------------------------------------------------------------------------------

// Whitelist for domains from which requests should be allowed
const whitelist = ["http://localhost:3000"];

// Function to deny access to domains except those in whitelist.
const corsOptions: CorsOptions = {
  origin: (
    origin: string | undefined,
    callback: (err: Error | null, allow?: boolean) => void
  ) => {
    // Allow requests without an Origin header (e.g., curl, Postman, server-to-server)
    // and requests from whitelisted origins.
    if (!origin || whitelist.includes(origin)) {
      callback(null, true);
    } else {
      callback(null, false);
    }
  },
};

const limiter = rateLimit({
  windowMs: 60 * 1000,
  limit: 50, // Limit each IP to 50 requests per minute
  standardHeaders: "draft-8",
  legacyHeaders: false,
});

// Add security headers (also disables X-Powered-By).
app.use(helmet());
// Enable CORS
app.use(cors(corsOptions));
// Rate Limit
app.use(limiter);
// Parses request body.
app.use(express.urlencoded({ extended: true }));
// Parses JSON passed inside body.
app.use(express.json());

// Routes -------------------------------------------------------------------------------------------

// Default route to check if server is working.
app.get("/api/v1", (_req: Request, res: Response) => {
  res.status(200).send("We are good to go!");
});

// Routes -----------------------------------------------------------------------------------------

app.use("/api/v1", router);

// Listening on PORT -------------------------------------------------------------------------------------------

server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
