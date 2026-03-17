import Joi from "joi";
const mobileRegex = /^[0-9]{10}$/;
const passRegex =
  /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[!@#$%^&*()_+={}\[\]:;,<.>?/~\\-]).{8,}$/;

const registerUserSchema = Joi.object({
  shopName: Joi.string().trim().required().messages({
    "string.empty": "Name is required",
    "string.min": "Name must be at least 3 characters",
    "any.required": "Name field is required",
  }),
  shopOwnerName: Joi.string().trim().required().messages({
    "string.empty": "shopName is required",
    "string.min": "shopName must be at least 3 characters",
    "any.required": "shopName field is required",
  }),
  phoneNo: Joi.string().trim().pattern(mobileRegex).required().messages({
    "string.empty": "Mobile number is required",
    "string.pattern.base": "Mobile number must be 10 digits",
    "any.required": "Mobile field is required",
  }),
  emailAddress: Joi.string().email().trim().required().messages({
    "string.empty": "Email is required",
    "string.email": "Enter a valid email",
    "any.required": "Email field is required",
  }),
  address: Joi.string().trim().required().messages({
    "string.empty": "Address is required",
    "string.min": "Address must me at least 6 characters",
    "any.required": "Password field is required",
  }),
  gstNo: Joi.string().min(15).trim().messages({
    "string.empty": "gstNo is required",
    "string.min": "gstNo must be at least 15 characters",
    "any.required": "gstNo field is required",
  }),
  password: Joi.string().min(8).pattern(passRegex).trim().required().messages({
    "string.empty": "Password is required",
    "string.min": "Password must be at least 6 characters",
    "any.required": "Password field is required",
  }),
});
const loginSchema = Joi.object({
  id: Joi.alternatives().try(
    Joi.string().trim().email().label("emailAddress"),
    Joi.string()
      .trim()
      .pattern(mobileRegex)
      .label("phoneNo")
      .required()
      .messages({
        "string.empty": "Id is required",
        "any.required": "Id field is required",
      }),
  ),
  password: Joi.string().min(8).pattern(passRegex).trim().required().messages({
    "string.empty": "Password is required",
    "string.min": "Password must be at least 6 characters",
    "any.required": "Password field is required",
  }),
});

export default { registerUserSchema, loginSchema };
