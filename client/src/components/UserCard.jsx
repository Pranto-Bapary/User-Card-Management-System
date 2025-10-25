import React, { use } from "react";
import { Link } from "react-router";
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate } from "react-router";

const UserCard = ({ userInfo }) => {
  const navigate = useNavigate();
  const deleteUser = async () => {
    const userId = userInfo._id;
    try {
      const response = await axios.delete(
        `http://localhost:3000/api/deleteUser/${userId}`
      );
      toast.success("User deleted successfully...");
      navigate("/");

    } catch (error) {
      console.log(error);
      toast.error("Sorry, try again...");
    }
  };
  return (
    <div>
      <div className="card bg-base-100 w-96 shadow-sm text-center py-4">
        <figure>
          <img
            src={userInfo.profilePic}
            alt="Shoes"
            className="h-28 w-28 rounded-full object-cover"
          />
        </figure>
        <div className="card-body mx-auto text-center">
          <h2 className="card-title justify-center">{userInfo.name}</h2>
          <p>{userInfo.email}</p>
          <p>{userInfo.age}</p>
          <div className="card-actions">
            <Link
              to={`/updateuser/${userInfo._id}`}
              className="btn btn-success"
            >
              Update
            </Link>
            <button className="btn btn-error" onClick={deleteUser}>
              Delete
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserCard;
