const userModel = require("../model/userModel");
//CRUD operations for user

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

const updateUser = async (req, res) => {
  try {
    const { phoneNumber, username } = req.body;
    const update = await userModel.findByIdAndUpdate(
      req.params.id,
      { phoneNumber, username },
      { new: true },
    );
    return res
      .status(200)
      .json({ message: "User updated successfully", data: update });
  } catch (err) {
    return res.status(500).json({
      message: "Error updating user",
      error: err.message,
    });
  }
};

const deleteUser = async (req, res) => {
  try {
    const delete_user = await userModel.findByIdAndDelete(req.params.id);
    return res
      .status(200)
      .json({ message: "User deleted successfully", data: delete_user });
  } catch (err) {
    return res.status(500).json({
      message: "Error deleting user",
      error: err.message,
    });
  }
};

module.exports = {
  getAllUsers,
  getOneUser,
  newUser,
  updateUser,
  deleteUser,
};
