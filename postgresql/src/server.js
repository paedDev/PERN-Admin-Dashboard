import express from "express";
import dotenv from "dotenv";
import { db } from "./db.js";
import { cars } from "./schema.js";
dotenv.config();
const router = express.Router();
const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json());

router.post("/", async (req, res) => {
  const { make, model, year, price } = req.body;

  try {
    // Validate input
    if (!make || !model || !year || !price) {
      return res.status(400).json({
        message: "Please provide all required fields",
      });
    }

    const [newCar] = await db
      .insert(cars)
      .values({
        make,
        year,
        model,
        price,
      })
      .returning();
    res.status(201).json({
      message: "Car created successfully",
      cars: newCar,
      sucess: true,
    });
  } catch (error) {
    console.error(`Error creating a car ${error.message}`);
    res.status(500).json({ message: "Server error" });
  }
});

app.use("/api/v1/cars", router);
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
