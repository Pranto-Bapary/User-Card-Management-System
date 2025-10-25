import axios from "axios";
import React, { useState } from "react";
import { useNavigate, useParams } from "react-router";
import { toast } from "react-toastify";
import { Navigate } from "react-router";

const UpdateUser = () => {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    address: "",
    profilePic: "",
    age: "",
  });

  const params = useParams();

  const handleFormChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const id = params.id;
      const response = await axios.put(
        `http://localhost:3000/api/updateUser/${id}`,
        formData
      );
      if (response.data) {
        toast.success("User updated successfully...");
        e.target.reset();
        navigate("/")
      }
    } catch (error) {
      console.log(error.message);
    }
  };
  return (
    <form onSubmit={handleSubmit} className="w-screen flex justify-center">
      <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-md border p-6">
        <h3 className="text-2xl font-semibold text-center">Update User</h3>

        <label className="label">Name</label>
        <input
          name="name"
          type="text"
          onChange={handleFormChange}
          className="input w-full"
          placeholder="Updated Name"
          required
        />

        <label className="label">Email</label>
        <input
          name="email"
          type="email"
          onChange={handleFormChange}
          className="input w-full"
          placeholder="Updated Email"
          required
        />

        <label className="label">Address</label>
        <input
          name="address"
          type="text"
          onChange={handleFormChange}
          className="input w-full"
          placeholder="Updated Address"
        />

        <label className="label">Profile Picture Link</label>
        <input
          name="profilePic"
          type="text"
          className="input w-full"
          placeholder="Updated Profile Picture Link"
          onChange={handleFormChange}
        />

        <label className="label">Age</label>
        <input
          name="age"
          type="number"
          onChange={handleFormChange}
          className="input w-full"
          placeholder="Updated Age"
        />

        <button type="submit" className="btn btn-secondary mt-4 w-full">
          Update User
        </button>
      </fieldset>
    </form>
  );
};

export default UpdateUser;
