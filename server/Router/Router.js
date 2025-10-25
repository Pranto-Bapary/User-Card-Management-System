const express = require('express')
const {getUserController, addUserController, deleteUserController, updateUserController} = require("../Controller/getUser")
const router = express.Router()


//API Endpoint: localhost:3000/api
router.get("/getUser",getUserController)
router.post("/addUser", addUserController)
router.delete("/deleteUser/:id", deleteUserController)
router.put("/updateUser/:id", updateUserController)


// export
module.exports = router