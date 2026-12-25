
export const validatePOD = (formData) => {
  const errors = {};

  if (!formData.customerName.trim()) {
    errors.customerName = "Customer name is required";
  }

  if (!formData.fromLocation.trim()) {
    errors.fromLocation = "From location is required";
  }

  if (!formData.toLocation.trim()) {
    errors.toLocation = "To location is required";
  }

  if (!formData.deliveryDate) {
    errors.deliveryDate = "Delivery date is required";
  } else if (new Date(formData.deliveryDate) > new Date(new Date().toDateString())) {
    errors.deliveryDate = "Delivery date cannot be in the future";
  }

  if (!formData.file) {
    errors.file = "Please upload a POD file";
  } else {
    const allowedTypes = [
      "application/pdf",
      "image/jpeg",
      "image/png"
    ];

    if (!allowedTypes.includes(formData.file.type)) {
      errors.file = "Only PDF, JPG and PNG files are allowed";
    }

    if (formData.file.size > 5 * 1024 * 1024) {
      errors.file = "File size should not exceed 5MB";
    }
  }

  return errors;
};
