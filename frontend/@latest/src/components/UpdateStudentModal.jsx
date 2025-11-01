import React, { useState, useEffect } from "react";
import { useUpdateStudent } from "../api/studentAPI";

const UpdateStudentModal = ({ isOpen, onClose, student, refetch }) => {
  const [name, setName] = useState("");
  const [standard, setStandard] = useState("");
  const [division, setDivision] = useState("");
  const [house, setHouse] = useState("");
  const [email, setEmail] = useState("");

  const updateStudent = useUpdateStudent();

  useEffect(() => {
    if (student) {
      setName(student.name);
      setStandard(student.standard);
      setDivision(student.division);
      setHouse(student.house);
      setEmail(student.email);
    }
  }, [student]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = { name, standard, division, house, email };
    try {
      await updateStudent.mutateAsync({ id: student._id, data: payload });
      refetch();
      onClose();
    } catch (err) {
      console.error("Failed to update student:", err);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-gray-50/30 bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded w-96">
        <h2 className="text-xl font-semibold mb-4">Update Student</h2>
        <form onSubmit={handleSubmit} className="flex flex-col gap-2">
          <input
            type="text"
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="border px-2 py-1 rounded"
            required
          />
          <input
            type="text"
            placeholder="Standard"
            value={standard}
            onChange={(e) => setStandard(e.target.value)}
            className="border px-2 py-1 rounded"
            required
          />
          <input
            type="text"
            placeholder="Division"
            value={division}
            onChange={(e) => setDivision(e.target.value)}
            className="border px-2 py-1 rounded"
            required
          />
          <input
            type="text"
            placeholder="House"
            value={house}
            onChange={(e) => setHouse(e.target.value)}
            className="border px-2 py-1 rounded"
            required
          />
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="border px-2 py-1 rounded"
            required
          />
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
              className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
            >
              Update
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default UpdateStudentModal;
