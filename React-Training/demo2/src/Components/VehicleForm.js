import { useState } from "react";

export default function VehicleForm() {
  const [vehicle, setVehicle] = useState({
    id: 0,
    name: "",
    category: "Select...",
    model: ""
  });

  const [errors, setErrors] = useState({});

  function handleChange(e) {
    const { name, value } = e.target;
    setVehicle(prev => ({ ...prev, [name]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    const validationErrors = validateVehicle(vehicle);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      alert("Vehicle is valid!");
      // Proceed with submit...
    }
  }

  return (
    <form onSubmit={handleSubmit} className="container mt-4">
      <input
        type="number"
        name="id"
        value={vehicle.id}
        onChange={handleChange}
        className="form-control my-2"
        placeholder="Enter Vehicle ID"
      />
      {errors.id && <div className="alert alert-danger">{errors.id}</div>}

      <input
        type="text"
        name="name"
        value={vehicle.name}
        onChange={handleChange}
        className="form-control my-2"
        placeholder="Enter Vehicle Name"
      />
      {errors.name && <div className="alert alert-danger">{errors.name}</div>}

      <select
        name="category"
        value={vehicle.category}
        onChange={handleChange}
        className="form-control my-2"
      >
        <option>Select...</option>
        <option>Car</option>
        <option>Bike</option>
        <option>Truck</option>
      </select>
      {errors.category && <div className="alert alert-danger">{errors.category}</div>}

      <input
        type="number"
        name="model"
        value={vehicle.model}
        onChange={handleChange}
        className="form-control my-2"
        placeholder="Enter Model Year"
      />
      {errors.model && <div className="alert alert-danger">{errors.model}</div>}

      <button className="btn btn-primary mt-3" type="submit">
        Submit
      </button>
    </form>
  );
}

function validateVehicle(vehicle) {
  const errors = {};
  if (vehicle.id <= 0) errors.id = "ID must be greater than 0.";
  if (!vehicle.name || vehicle.name.trim().length < 3)
    errors.name = "Name must be at least 3 characters.";
  if (vehicle.category === "Select...")
    errors.category = "Please select a valid category.";
  const currentYear = new Date().getFullYear();
  if (!vehicle.model || parseInt(vehicle.model) > currentYear)
    errors.model = `Model year must be ${currentYear} or earlier.`;
  return errors;
}
