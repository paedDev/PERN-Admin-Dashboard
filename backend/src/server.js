import express from "express";
import dotenv from "dotenv";
import { db } from "./db.js";
import { cars } from "./schema.js";
import { desc, eq } from "drizzle-orm";
import cors from "cors";
import { rateLimit } from "express-rate-limit";
dotenv.config();
const router = express.Router();
const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json());
const corsOptions = {
  origin: process.env.CLIENT_URL,
  credentials: true,
};
app.use(cors(corsOptions));
// CRUD end points
// Create a new car endpoint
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
      success: true,
    });
  } catch (error) {
    console.error(`Error creating a car ${error.message}`);
    res.status(500).json({ message: "Server error" });
  }
});
// Get all cars endpoint
router.get("/", async (req, res) => {
  try {
    const getAllCars = await db
      .select()
      .from(cars)
      .orderBy(desc(cars.createdAT));
    res.status(200).json({
      message: "Cars retrieved successfully",
      success: true,
      cars: getAllCars,
    });
  } catch (error) {
    console.error(`Error retrieving cars ${error.message}`);
    return res.status(500).json({
      message: "Server error",
    });
  }
});
// Get a single car by id endpoint
router.get("/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);

    const [getSingleCar] = await db.select().from(cars).where(eq(cars.id, id));

    if (!getSingleCar) {
      return res.status(404).json({
        message: "Car not found",
        success: false,
      });
    }
    res.status(200).json({
      message: "Cars retrieved successfully",
      success: true,
      car: getSingleCar,
    });
  } catch (error) {
    console.error(`Error retrieving cars ${error.message}`);
    return res.status(500).json({
      message: "Server error",
    });
  }
});
// Update a single car by id endpoint
router.put("/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);
    const { make, model, price, year } = req.body;
    const [updateCar] = await db
      .update(cars)
      .set({
        make,
        model,
        price,
        year,
      })
      .where(eq(cars.id, id))
      .returning();

    if (!updateCar) {
      return res.status(404).json({
        message: "Car not found",
        success: false,
      });
    }
    res.status(200).json({
      message: "Car updated successfully",
      success: true,
      car: updateCar,
    });
  } catch (error) {
    console.error(`Error updating a car ${error.message}`);
    return res.status(500).json({
      message: "Server Error",
    });
  }
});
// Delete a single car by id endpoint
router.delete("/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);
    const [deleteCar] = await db
      .delete(cars)
      .where(eq(cars.id, id))
      .returning();

    if (!deleteCar) {
      return res.status(404).json({
        message: "Car not found",
        success: false,
      });
    }
    res.status(200).json({
      message: "Car deleted successfully",
      success: true,
      car: deleteCar,
    });
  } catch (error) {
    console.error(`Error deleting a car ${error.message}`);
    return res.status(500).json({
      message: "Server Error",
    });
  }
});

// create a logger middleware
const logger = (req, res, next) => {
  const timeStamp = new Date().toLocaleString();
  console.log(`${timeStamp} - ${req.method} ${req.url}`);
  next();
};
const globalLimiter = rateLimit({
  windowMs: 5 * 60 * 1000, // 5mins
  limit: 100,
  message: "Too many attempts, try again later",
});
app.use(globalLimiter);
app.use(logger);
app.use("/api/v1/cars", router, globalLimiter);
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
