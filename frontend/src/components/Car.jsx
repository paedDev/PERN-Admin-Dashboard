import React, { useEffect, useState } from "react";
import axios from "axios";
import { X } from "lucide-react";
const Car = ({ car, refreshCars }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [formData, setFormData] = useState({
    make: car.make,
    model: car.model,
    year: car.year,
    price: car.price,
  });
  const handleDelete = async () => {
    //  Implement delete functionality here
    try {
      if (window.confirm("Are you sure you want to delete this car?")) {
        const response = await axios.delete(
          `${import.meta.env.VITE_API_URL}/api/v1/cars/${car.id}`,
        );
        console.log(response.data);
        refreshCars(); // Refresh the car list after the deletion of cars
      }
    } catch (error) {
      console.error("Error deleting car:", error);
    }
  };
  const handleEdit = async () => {
    // Implement edit functionality here

    try {
      const response = await axios.put(
        `${import.meta.env.VITE_API_URL}/api/v1/cars/${car.id}`,
        {
          make: formData.make,
          model: formData.model,
          year: Number(formData.year),
          price: Number(formData.price),
        },
      );
      console.log(response.data);
      refreshCars();
      setIsOpen(false);
    } catch (error) {
      console.error(`Error editing car ${error.message}`);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Implement form submission for editing car details here
    handleEdit();
  };

  const handleValueChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };
  return (
    <>
      <div className=" border shadow-xl gap-5 rounded-xl p-5 border-gray-300 mt-2">
        <div className="space-y-3">
          <h2 className="text-xl font-bold uppercase">{car.make}</h2>
          <p className="text-gray-400 text-lg">{car.model}</p>
          <div className="flex items-center justify-between ">
            <p>{car.year}</p>
            <p>{car.price}</p>
          </div>
          <div className="flex items-center justify-end space-x-4 text-sm mt-8">
            <button
              onClick={() => setIsOpen(true)}
              className="bg-blue-500 px-4 py-3 text-white hover:bg-blue-600 rounded-xl transition duration-300"
            >
              Edit
            </button>
            <button
              onClick={handleDelete}
              className="bg-red-500 px-4 py-3 text-white hover:bg-red-600 rounded-xl transition duration-300"
            >
              Delete
            </button>
          </div>
        </div>
      </div>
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
                    value={formData.model}
                    required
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
                    name="year"
                    value={formData.year}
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
                    Save
                  </button>
                  <button
                    type="button" //
                    onClick={() => setIsOpen(false)}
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

export default Car;
