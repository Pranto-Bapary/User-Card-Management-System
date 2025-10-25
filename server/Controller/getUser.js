const User = require("../Model/userSchema");

const getUserController = async (req, res) => {
  try {
    const user = await User.find();
    res.send({
      message: "User fetched successfully.",
      data: user,
    });
  } catch (error) {
    console.log(error.message);
    res.send(error.message);
  }
};

const addUserController = async (req, res) => {
  const { name, email, address, profilePic, age } = req.body;
  try {
    const user = new User({
      name,
      email,
      address,
      profilePic,
      age,
    });
    await user.save();
    res.send({
      message: "User added successfully",
      data: user,
    });
  } catch (error) {
    console.log(error.message);
    res.send(error.message);
  }
};

const deleteUserController = async (req, res) => {
  try {
    const { id } = req.params;
    const user = await User.findByIdAndDelete(id)

    res.send({
      message: "User deleted successfully!!",
      data: user
    });
  } catch (error) {
    console.log(error.message);
    res.send(error.message);
  }
};

const updateUserController = async(req, res) => {
  try {
    const {id} = req.params
    const {name, email, address, profilePic, age} = req.body
    const user = await User.findByIdAndUpdate(id,{
      name,
      email,
      address,
      profilePic,
      age
    })
    res.send({
      message: "User updated successfully",
      data: user
    })
  } catch (error) {
    console.log(error.message)
    res.send(error.message)
  }
}

module.exports = { getUserController, addUserController, deleteUserController, updateUserController };
