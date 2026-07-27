import { Request, Response } from "express";

// Example Controller Function
export const getName = async (req: Request, res: Response): Promise<void> => {
  try {
    // Add your controller specific code here
    res.status(200).json({ message: "Hello from demo controller!", name: "John Doe" });
    return;
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Something went wrong!" });
    return;
  }
};
