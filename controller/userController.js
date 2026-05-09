const userModel = require("../model/userModel");

exports.getAllUsers = async (req, res) => {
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


exports.getOneUser = async (req, res) => {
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
