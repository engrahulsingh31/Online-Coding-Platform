const validator = require("validator");

const validate = (data) => {
  const mandatoryfield = ["firstName", "emailId", "password"];
  const isAllowed = mandatoryfield.every((k) =>
    Object.keys(data).includes(k) && String(data[k]).trim().length > 0
  );
  if (!isAllowed) {
    throw new Error("All required fields (firstName, emailId, password) must be provided");
  }

  if (String(data.firstName).trim().length < 3 || String(data.firstName).trim().length > 20) {
    throw new Error("First name must be between 3 and 20 characters");
  }

  if (!validator.isEmail(data.emailId)) {
    throw new Error("Invalid email address");
  }

  if (!validator.isStrongPassword(data.password)) {
    throw new Error(
      "Password must be at least 8 characters and include uppercase, lowercase, number, and symbol"
    );
  }
};

module.exports = validate;
