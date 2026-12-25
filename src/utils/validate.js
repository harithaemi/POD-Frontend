
export const validateSignup = (formData) => {
    const errors = {};

    if (!formData.username.trim()) {
        errors.username = "Username is required";
    } else if (formData.username.trim().length < 3) {
        errors.username = "Username must be at least 3 characters";
    }

    if (!formData.email.trim()) {
        errors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
        errors.email = "Enter a valid email address";
    }

    if (!formData.role) {
        errors.role = "Please choose a role";
    } else if (!["driver", "admin"].includes(formData.role)) {
        errors.role = "Please choose a valid role";
    }

    if (!formData.password) {
        errors.password = "Password is required";
    } else if (formData.password.length < 8) {
        errors.password = "Password must be at least 8 characters";
    }

    return errors;
};

export const validateLogin = (data) => {
    const errors = {};

    if (!data.email.trim()) {
        errors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
        errors.email = "Enter a valid email";
    }

    if (!data.password.trim()) {
        errors.password = "Password is required";
    }

    return errors;
};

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
