export default function validateVehicle(vehicle) {
    const errors = {};

    if (vehicle.id <= 0) {
      errors.id = "ID must be greater than 0.";
    }

    if (!vehicle.name || vehicle.name.trim().length < 3) {
      errors.name = "Name must be at least 3 characters long.";
    }

    if (vehicle.category === "Select...") {
      errors.category = "Please select a valid category.";
    }

    const currentYear = new Date().getFullYear();
    if (!vehicle.model || vehicle.model > currentYear) {
      errors.model = `Model year must be ${currentYear} or earlier.`;
    }

    return errors;
  }