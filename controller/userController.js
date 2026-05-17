const userModel = require("../model/userModel");

const getAllUsers = async (req, res) => {
  try {
    const getAll = await userModel.find();
    return res
      .status(200)
      .json({ message: "Users fetched successfully", data: getAll });
  } catch (err) {
    return res
      .status(500)
      .json({ message: "Error fetching users", error: err.message });
  }
};

const getOneUser = async (req, res) => {
  try {
    const getOne = await userModel.findById(req.params.id);
    return res
      .status(200)
      .json({ message: "User fetched successfully", data: getOne });
  } catch (err) {
    return res
      .status(500)
      .json({ message: "Error fetching user", error: err.message });
  }
};

const newUser = async (req, res) => {
  try {
    const { username, password, phoneNumber, email } = req.body;
    const user = await userModel.create({
      username,
      password,
      phoneNumber,
      email,
    });

    return res
      .status(201)
      .json({ message: "User created successfully", data: user });
  } catch (err) {
    return res.status(500).json({
      message: "Error creating user",
      error: err.message,
    });
  }
};

module.exports = {
  getAllUsers,
  getOneUser,
  newUser,
};
