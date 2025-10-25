import axios from "axios";
import React, { useState } from "react";
import { toast } from "react-toastify";
import { useNavigate } from "react-router";

const AddUser = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    address: "",
    profilePic: "",
    age: "",
  });

  const handleFormChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post(
        "http://localhost:3000/api/addUser",
        formData
      );
      if (response.data) {
        toast.success("User added successfully...");
        e.target.reset();
        navigate("/");
      }
    } catch (error) {
      console.log(error.message);
      toast.error("Sorry an Error Occured...");
    }
  };
  return (
    <form onSubmit={handleSubmit} className="w-screen flex justify-center">
      <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-md border p-6">
        <h3 className="text-2xl font-semibold text-center">Add New User</h3>

        <label className="label">Name</label>
        <input
          type="text"
          name="name"
          onChange={handleFormChange}
          className="input w-full"
          placeholder="Name"
          required
        />

        <label className="label">Email</label>
        <input
          type="email"
          name="email"
          onChange={handleFormChange}
          className="input w-full"
          placeholder="Email"
          required
        />

        <label className="label">Address</label>
        <input
          type="text"
          name="address"
          onChange={handleFormChange}
          className="input w-full"
          placeholder="Address"
          required
        />

        <label className="label">Profile Picture Link</label>
        <input
          type="text"
          name="profilePic"
          onChange={handleFormChange}
          className="input w-full"
          placeholder="Profile Picture Link"
          required
        />

        <label className="label">Age</label>
        <input
          type="number"
          name="age"
          onChange={handleFormChange}
          className="input w-full"
          placeholder="Age"
          required
        />

        <button type="submit" className="btn btn-success mt-4 w-full">
          Add
        </button>
      </fieldset>
    </form>
  );
};

export default AddUser;
