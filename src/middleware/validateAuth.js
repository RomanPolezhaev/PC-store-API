export function validateRegister(req, res, next) {
  const { name, email, password } = req.body;
  const errors = [];

  if (typeof name !== "string" || name.trim().length === 0) {
    errors.push("Name is required");
  } else if (name.trim().length > 100) {
    errors.push("Name must not exceed 100 characters");
  }

  if (typeof email !== "string" || email.trim().length === 0) {
    errors.push("Email is required");
  } else if (
    email.length > 255 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
  ) {
    errors.push("Invalid email address");
  }

  if (typeof password !== "string" || password.length < 8) {
    errors.push("Password must contain at least 8 characters");
  } else if (password.length > 128) {
    errors.push("Password must not exceed 128 characters");
  }

  if (errors.length > 0) {
    return res.status(400).json({
      error: "Validation failed",
      details: errors,
    });
  }

  next();
}

export function validateLogin(req, res, next) {
  const { email, password } = req.body;
  const errors = [];

  if (typeof email !== "string" || email.trim().length === 0) {
    errors.push("Email is required");
  } else if (
    email.length > 255 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
  ) {
    errors.push("Invalid email address");
  }

  if (typeof password !== "string" || password.length === 0) {
    errors.push("Password is required");
  } else if (password.length > 128) {
    errors.push("Password must not exceed 128 characters");
  }

  if (errors.length > 0) {
    return res.status(400).json({
      error: "Validation failed",
      details: errors,
    });
  }

  next();
}
