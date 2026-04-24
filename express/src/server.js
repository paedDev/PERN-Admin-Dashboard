import express from "express";

const app = express();

const PORT = process.env.PORT || 5000;

const router = express.Router();
// A middleware to parse JSON bodies
app.use(express.json());
// A middleware for logger
app.use((req, res, next) => {
  const timeStamp = new Date().toLocaleString();
  console.log(`${timeStamp} - ${req.method} ${req.url}`);
  next();
});
let cars = [
  {
    id: 1,
    make: "Toyota",
    model: "Camry",
    year: 2020,
    price: 28000,
  },
  {
    id: 2,
    make: "Honda",
    model: "Civic",
    year: 2021,
    price: 25000,
  },
  {
    id: 3,
    make: "Ford",
    model: "Mustang",

    year: 2022,
    price: 35000,
  },
];
// CRUD Endpoints for Cars API
router.get("/", (req, res) => {
  res.json({
    message: "Welcome to the Cars API",
    cars: cars,
    success: true,
  });
});

router.post("/", (req, res) => {
  const { make, model, year, price } = req.body;
  const newCar = {
    id: cars.length + 1,
    make: make,
    model: model,
    year: Number(year),
    price: Number(price),
  };

  cars.push(newCar);
  res.status(201).json({
    message: "",
    car: newCar,
  });
});
router.put("/:id", (req, res) => {
  const { id } = Number(req.params);
  const index = cars.findIndex((car) => car.id === id);

  if (index === -1) {
    return res.status(404).json({
      message: "Car not found",
    });
  }
  const { make, model, year, price } = req.body;
});
router.delete("/:id", (req, res) => {
  const { id } = req.params;
  res.send(`Deleting car with ID: ${id}`);
});

router.get("/:id", (req, res) => {
  const id = req.params.id;
  const car = cars.find((car) => car.id === parseInt(id));
  if (!car) {
    return res.status(404).json({
      message: "Car not found",
    });
  }
  res.json({
    message: "",
    car: car,
  });
});

app.use("/api/v1/cars", router);

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
