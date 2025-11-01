import React, { useState } from "react";
import { useAddStudent } from "../api/studentAPI";

export default function AddStudentModal({ isOpen, onClose }) {
  const addStudent = useAddStudent();
  const [formData, setFormData] = useState({
    name: "",
    aadharNumber: "",
    dob: "",
    fatherAadhar: "",
    motherAadhar: "",
    address: "",
    bloodGroup: "",
    gender: "",
    category: "",
    religion: "",
    placeOfBirthCity: "",
    placeOfBirthState: "",
    placeOfBirthCountry: "India",
    standard: "",
    division: "",
    house: "",
    primaryContact: "",
    email: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("->>>>>>>>>>>>>>>", formData);

    addStudent.mutate(formData, {
      onSuccess: () => {
        alert("Student added successfully!");
        onClose();
      },
      onError: (err) => {
        alert(err.response?.data?.message || "Something went wrong!");
      },
    });
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-gray-50/30 bg-opacity-50 flex justify-center items-center z-50">
      <div className="bg-white rounded-lg p-6 w-[600px] max-h-[90vh] overflow-y-auto">
        <h2 className="text-xl font-bold mb-4">Add New Student</h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            name="name"
            placeholder="Student Name (as on Aadhar card)"
            value={formData.name}
            onChange={handleChange}
            className="border p-2 w-full rounded"
          />
          <div className="flex gap-4">
            <input
              type="text"
              name="aadharNumber"
              placeholder="Student Aadhar Number"
              value={formData.aadharNumber}
              onChange={handleChange}
              className="border p-2 w-full rounded"
            />
            <input
              type="date"
              name="dob"
              placeholder="Date of Birth"
              value={formData.dob}
              onChange={handleChange}
              className="border p-2 w-full rounded"
            />
          </div>
          <div className="flex gap-4">
            <input
              type="text"
              name="fatherAadhar"
              placeholder="Father's Aadhar Number"
              value={formData.fatherAadhar}
              onChange={handleChange}
              className="border p-2 w-full rounded"
            />
            <input
              type="text"
              name="motherAadhar"
              placeholder="Mother's Aadhar Number"
              value={formData.motherAadhar}
              onChange={handleChange}
              className="border p-2 w-full rounded"
            />
          </div>
          <div className="flex gap-4">
            <input
              type="text"
              name="standard"
              placeholder="Standard"
              value={formData.standard}
              onChange={handleChange}
              className="border p-2 w-full rounded"
            />
            <input
              type="text"
              name="division"
              placeholder="Division"
              value={formData.division}
              onChange={handleChange}
              className="border p-2 w-full rounded"
            />
          </div>

          <div className="flex gap-4">
            <select
              name="house"
              value={formData.house}
              onChange={handleChange}
              className="border p-2 w-full rounded"
            >
              <option value="">Select House</option>
              <option value="Green">Green</option>
              <option value="Red">Red</option>
              <option value="Blue">Blue</option>
              <option value="White">White</option>
            </select>

            <input
              type="text"
              name="primaryContact"
              placeholder="Primary Contact"
              value={formData.primaryContact}
              onChange={handleChange}
              className="border p-2 w-full rounded"
            />
          </div>

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            className="border p-2 w-full rounded"
          />
          <textarea
            name="address"
            placeholder="Permanent Address"
            value={formData.address}
            onChange={handleChange}
            className="border p-2 w-full rounded"
          />
          <div className="flex gap-4">
            <select
              name="bloodGroup"
              value={formData.bloodGroup}
              onChange={handleChange}
              className="border p-2 w-full rounded"
            >
              <option value="">Select Blood Group</option>
              <option value="A+">A+</option>
              <option value="A-">A-</option>
              <option value="B+">B+</option>
              <option value="B-">B-</option>
              <option value="O+">O+</option>
              <option value="O-">O-</option>
              <option value="AB+">AB+</option>
              <option value="AB-">AB-</option>
            </select>
            <select
              name="gender"
              value={formData.gender}
              onChange={handleChange}
              className="border p-2 w-full rounded"
            >
              <option value="">Select Gender</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </select>
          </div>
          <div className="flex gap-4">
            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              className="border p-2 w-full rounded"
            >
              <option value="">Select Category</option>
              <option value="General">General</option>
              <option value="OBC">OBC</option>
              <option value="SC">SC</option>
              <option value="ST">ST</option>
            </select>
            <input
              type="text"
              name="religion"
              placeholder="Religion / Caste"
              value={formData.religion}
              onChange={handleChange}
              className="border p-2 w-full rounded"
            />
          </div>
          <div className="flex gap-4">
            <input
              type="text"
              name="placeOfBirthCity"
              placeholder="City"
              value={formData.placeOfBirthCity}
              onChange={handleChange}
              className="border p-2 w-full rounded"
            />
            <input
              type="text"
              name="placeOfBirthState"
              placeholder="State"
              value={formData.placeOfBirthState}
              onChange={handleChange}
              className="border p-2 w-full rounded"
            />
            <input
              type="text"
              name="placeOfBirthCountry"
              placeholder="Country"
              value={formData.placeOfBirthCountry}
              onChange={handleChange}
              className="border p-2 w-full rounded"
              disabled
            />
          </div>

          <div className="flex justify-end gap-2 mt-4">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 border rounded"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-blue-600 text-white rounded"
            >
              Save Student
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
