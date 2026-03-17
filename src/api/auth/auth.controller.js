import User from "../../database/model/User.js";
import validator from "../../helper/validator.js";
import bcrypt from "bcryptjs";
import helper from "../../helper/helper.js";

class authController {
  async registerUser(req, res) {
    try {
      const result = await validator.registerUserSchema.validateAsync(req.body);

      const existingUser = await User.findOne({
        $or: [
          { emailAddress: result.emailAddress },
          { phoneNo: result.phoneNo },
        ],
      });
      if (existingUser) {
        return res.status(400).json({
          success: false,
          message: "User already registered",
        });
      }
      console.log(result);
      const salt = await bcrypt.genSalt(10);
      const hashPassword = await bcrypt.hash(result.password, salt);
      const user = await User.create({
        shopName: result.shopName,
        shopOwnerName: result.shopOwnerName,
        phoneNo: result.phoneNo,
        emailAddress: result.emailAddress,
        address: result.address,
        password: hashPassword,
      });
      return res.status(200).json({
        success: true,
        message: "User Created !!",
        data: user,
      });
    } catch (error) {
      console.log(error);
      return res.status(400).json({
        success: false,
        message: "user not created !!",
      });
    }
  }
  async loginUser(req, res) {
    try {
      const result = await validator.loginSchema.validateAsync(req.body);
      console.log(result)
       const existingUser = await User.findOne({
        $or: [
          { emailAddress: result.id },
          { phoneNo: result.id },
        ],
      });
      console.log(existingUser)
      // Check user is registered or not
      if (!existingUser) {
        return res.status(400).json({
          success: false,
          message: "User not Registered",
        });
      }
      // Compare password result.password and user.password
      const comparePassword = await bcrypt.compare(
        result.password,
        existingUser.password,
      );
      if (!comparePassword) {
        return res.status(401).json({
          success: false,
          message: "Incorrect Password !!",
        });
      }
      // Payload for the JWT
      const payload = {
        id: existingUser._id,
        shopName:existingUser.shopName,
        shopOwnerName:existingUser.shopOwnerName,
        emailAddress: existingUser.emailAddress,
        phoneNo: existingUser.phoneNo,
      };
      const token = await helper.generateToken(payload);

      return res.status(200).json({
        success: true,
        message: "Login Successful !!",
        token: token,
        data: {
         id: existingUser._id,
        shopName:existingUser.shopName,
        shopOwnerName:existingUser.shopOwnerName,
        emailAddress: existingUser.emailAddress,
        phoneNo: existingUser.phoneNo,
        },
      });
    } catch (error) {
      console.log(error);
      return res.status(400).json({
        success: true,
        message:error.details[0].message,
      });
    }
  }
}
export default new authController();
