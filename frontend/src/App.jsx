import React from "react";
import Car from "./components/Car";
import axios from "axios";
import { useState, useEffect } from "react";
import { Plus, X } from "lucide-react";
const App = () => {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(false);
  // open the create car form using modal
  const [isOpen, setIsOpen] = useState(false);
  // form data
  const [formData, setFormData] = useState({
    make: "",
    model: "",
    year: "",
    price: "",
  });

  const handleValueChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };
  const handleSubmit = async () => {
    // Submit the form data to the backend API
    try {
      const response = await axios.post(
        `${import.meta.env.VITE_API_URL}/api/v1/cars/`,
        formData,
      );
      console.log(response.data);
    } catch (error) {
      console.error(`Error creating car ${error.message}`);
    }
  };

  useEffect(() => {
    fetchCars();
  }, []);
  const fetchCars = async () => {
    try {
      setLoading(true);
      const response = await axios.get(
        `${import.meta.env.VITE_API_URL}/api/v1/cars/`,
      );
      setCars(response.data.cars);
      console.log(response.data.cars);
    } catch (error) {
      console.error(`Error fetching cars ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="text-2xl p-10 text-gray-600 flex gap-10 h-screen  flex-col items-center ">
        <div className="flex items-center justify-center gap-5">
          <h1 className="text-3xl font-semibold text-gray-800">
            Welcome to the Car Store
          </h1>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="flex items-center space-x-2 py-2 px-4 border rounded-xl text-sm"
          >
            <p className="lg:block hidden">Create Car</p>

            <Plus className="size-4 lg:hidden block" />
          </button>
        </div>
        <ul className="grid lg:grid-cols-4 md:grid-cols-2 grid-cols-1 gap-5 w-full">
          {cars.map((car) => (
            <Car key={car.id} car={car} refreshCars={fetchCars} />
          ))}
        </ul>
      </div>

      {/* Create Car form */}
      {isOpen && (
        <div className="z-10 fixed top-0 left-0 w-full h-full bg-black/40 bg-opacity-50 flex flex-col items-center justify-center transition duration-500 backdrop:backdrop-blur-sm ">
          <div className="bg-white p-10 rounded-lg `w-[400px]` relative shadow-2xl ">
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-4 right-4 text-gray-500 hover:text-black"
            >
              <X className="size-5" />
            </button>
            <form action="" onSubmit={handleSubmit}>
              <div className="space-y-10">
                <h2 className="text-center text-2xl font-bold text-gray-800">
                  Create Car
                </h2>

                <div className="flex flex-col space-y-2">
                  <label
                    htmlFor="make"
                    className="text-sm font-medium text-gray-700"
                  >
                    Make
                  </label>
                  <input
                    id="make"
                    type="text"
                    onChange={handleValueChange}
                    value={formData.make}
                    name="make"
                    required
                    placeholder="e.g. Toyota"
                    className="border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <label
                    htmlFor="model"
                    className="text-sm font-medium text-gray-700"
                  >
                    Model
                  </label>
                  <input
                    id="model"
                    type="text"
                    onChange={handleValueChange}
                    name="model"
                    required
                    value={formData.model}
                    placeholder="e.g. Camry"
                    className="border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <label
                    htmlFor="year"
                    className="text-sm font-medium text-gray-700"
                  >
                    Year
                  </label>
                  <input
                    id="year"
                    type="text"
                    onChange={handleValueChange}
                    value={formData.year}
                    name="year"
                    required
                    placeholder="e.g. 2021"
                    className="border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <label
                    htmlFor="price"
                    className="text-sm font-medium text-gray-700"
                  >
                    Price
                  </label>
                  <input
                    id="price"
                    type="text"
                    value={formData.price}
                    onChange={handleValueChange}
                    name="price"
                    required
                    placeholder="e.g. $25,000"
                    className="border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div className="flex items-center justify-end gap-2">
                  <button
                    type="submit"
                    className="text-sm  px-4 py-3 rounded-xl shadow-sm border-gray-300 bg-blue-500 text-white hover:bg-blue-600 transition duration-300"
                  >
                    Create Car
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsOpen(!isOpen)}
                    className="text-sm px-4 py-3 rounded-xl shadow-sm border border-gray-300"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export default App;
