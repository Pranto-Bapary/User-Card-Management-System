import React, { useEffect, useState } from "react";
import UserCard from "../components/UserCard";
import AddUser from "./AddUser";
import UpdateUser from "./UpdateUser";
import axios from "axios";

export const Home = () => {
  const [allUsers, setAllUsers] = useState([]);

  const getAllUsers = async () => {
    const response = await axios.get("http://localhost:3000/api/getUser");
    setAllUsers(response.data.data);
  };

  console.log(allUsers)

  useEffect(() => {
    getAllUsers();
  }, [allUsers]);

  return (
    <div className="flex gap-5 justify-center flex-wrap">
      {allUsers.map((singleUser) => (
        <UserCard key={singleUser._id} userInfo={singleUser} />
      ))}
    </div>
  );
};
