import React, { useEffect, useState } from "react";
import {
  useStudents,
  useAddStudent,
  useDeleteStudent,
  useUpdateStudent,
} from "../api/studentAPI";
import AddStudentModal from "./AddStudentModal";
import UpdateStudentModal from "./UpdateStudentModal";

import * as XLSX from "xlsx";
import { saveAs } from "file-saver";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import { Edit, Trash2 } from "lucide-react";

const Student = () => {
  const [openStudentModal, setOpenStudentModal] = useState(false);
  const { data: studentsData, isLoading, isError, refetch } = useStudents();
  const [editingStudent, setEditingStudent] = useState(null);
  const [openUpdateModal, setOpenUpdateModal] = useState(false);

  const updateStudent = useUpdateStudent();
  const deleteStudent = useDeleteStudent();

  const [search, setSearch] = useState("");
  const [filterStandard, setFilterStandard] = useState("");
  const [filterDivision, setFilterDivision] = useState("");
  const [filterHouse, setFilterHouse] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  useEffect(() => {
    console.log("Students:", studentsData);
  }, [studentsData]);

  const handleDeleteStudent = async (id) => {
    await deleteStudent.mutateAsync(id);
    refetch();
  };

  const filteredStudents = studentsData?.students
    ?.filter((student) =>
      student.name.toLowerCase().includes(search.toLowerCase())
    )
    .filter((student) =>
      filterStandard ? student.standard === filterStandard : true
    )
    .filter((student) =>
      filterDivision ? student.division === filterDivision : true
    )
    .filter((student) => (filterHouse ? student.house === filterHouse : true));

  const totalPages = Math.ceil((filteredStudents?.length || 0) / itemsPerPage);
  const paginatedStudents = filteredStudents?.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handleExportXLS = () => {
    if (!filteredStudents || filteredStudents.length === 0) {
      alert("No students to export!");
      return;
    }

    const worksheet = XLSX.utils.json_to_sheet(
      filteredStudents.map((student, index) => ({
        "Student ID": `STU00${index + 1}`,
        Name: student.name,
        Standard: student.standard,
        Division: student.division,
        House: student.house,
        Email: student.email,
      }))
    );

    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Students");

    const excelBuffer = XLSX.write(workbook, {
      bookType: "xlsx",
      type: "array",
    });
    const blob = new Blob([excelBuffer], {
      type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    });
    saveAs(blob, "students.xlsx");
  };

  const handleExportPDF = () => {
    if (!filteredStudents || filteredStudents.length === 0) {
      alert("No students to export!");
      return;
    }

    const doc = new jsPDF();
    doc.text("Students List", 14, 15);

    autoTable(doc, {
      startY: 20,
      head: [["Student ID", "Name", "Standard", "Division", "House", "Email"]],
      body: filteredStudents.map((student, index) => [
        `STU00${index + 1}`,
        student.name,
        student.standard,
        student.division,
        student.house,
        student.email,
      ]),
      styles: { fontSize: 10 },
    });

    doc.save("students.pdf");
  };

  if (isLoading) return <div className="p-4">Loading students...</div>;
  if (isError)
    return <div className="p-4 text-red-500">Error loading students.</div>;
  //   <div className="p-4 mt-4">
  //     <h2 className="text-xl font-semibold mb-4">Students</h2>

  //     {/* Top Buttons */}
  //     <div className="flex gap-2 mb-4">
  //       <button
  //         onClick={() => setOpenStudentModal(true)}
  //         className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
  //       >
  //         + Add Student
  //       </button>
  //       <button
  //         onClick={handleExportXLS}
  //         className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
  //       >
  //         Export XLS
  //       </button>
  //       <button
  //         onClick={handleExportPDF}
  //         className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
  //       >
  //         Export PDF
  //       </button>
  //     </div>

  //     {/* Filters */}
  //     <div className="flex gap-2 mb-4 items-center">
  //       <input
  //         type="text"
  //         placeholder="Search students..."
  //         value={search}
  //         onChange={(e) => setSearch(e.target.value)}
  //         className="border px-2 py-1 rounded w-1/3"
  //       />
  //       <select
  //         value={filterStandard}
  //         onChange={(e) => setFilterStandard(e.target.value)}
  //         className="border px-2 py-1 rounded"
  //       >
  //         <option value="">All Standards</option>
  //         <option value="Grade 4">Grade 4</option>
  //         <option value="Grade 5">Grade 5</option>
  //         <option value="Grade 6">Grade 6</option>
  //       </select>
  //       <select
  //         value={filterDivision}
  //         onChange={(e) => setFilterDivision(e.target.value)}
  //         className="border px-2 py-1 rounded"
  //       >
  //         <option value="">All Divisions</option>
  //         <option value="A">A</option>
  //         <option value="B">B</option>
  //         <option value="C">C</option>
  //       </select>
  //       <select
  //         value={filterHouse}
  //         onChange={(e) => setFilterHouse(e.target.value)}
  //         className="border px-2 py-1 rounded"
  //       >
  //         <option value="">All Houses</option>
  //         <option value="Red">Red House</option>
  //         <option value="Blue">Blue House</option>
  //         <option value="Green">Green House</option>
  //         <option value="White">White House</option>
  //       </select>
  //     </div>

  //     {/* Students Table */}
  //     {/* <table className="w-full border border-gray-300">
  //       <thead className="bg-gray-100">
  //         <tr>
  //           <th className="border px-4 py-2 text-left">Student ID</th>
  //           <th className="border px-4 py-2 text-left">Name</th>
  //           <th className="border px-4 py-2 text-left">Standard</th>
  //           <th className="border px-4 py-2 text-left">Division</th>
  //           <th className="border px-4 py-2 text-left">House</th>
  //           <th className="border px-4 py-2 text-left">Email</th>
  //           <th className="border px-4 py-2 text-center w-[150px]">Actions</th>
  //         </tr>
  //       </thead>
  //       <tbody>
  //         {paginatedStudents && paginatedStudents.length > 0 ? (
  //           paginatedStudents.map((student, index) => (
  //             <tr key={student._id}>
  //               <td className="border px-4 py-2">STU00{index + 1}</td>
  //               <td className="border px-4 py-2">{student.name}</td>
  //               <td className="border px-4 py-2">{student.standard}</td>
  //               <td className="border px-4 py-2">{student.division}</td>
  //               <td className="border px-4 py-2">
  //                 <span
  //                   className={`px-2 py-1 rounded text-white ${
  //                     student.house === "Red"
  //                       ? "bg-red-500"
  //                       : student.house === "Blue"
  //                       ? "bg-blue-500"
  //                       : student.house === "Green"
  //                       ? "bg-green-500"
  //                       : "bg-gray-500"
  //                   }`}
  //                 >
  //                   {student.house} House
  //                 </span>
  //               </td>
  //               <td className="border px-4 py-2">{student.email}</td>
  //               <td className="border px-4 py-2">
  //                 <div className="flex items-center justify-center gap-3">
  //                   <button
  //                     onClick={() => {
  //                       setEditingStudent(student);
  //                       setOpenUpdateModal(true);
  //                     }}
  //                     className="text-green-600 hover:text-green-800"
  //                     title="Edit"
  //                   >
  //                     <Edit size={18} />
  //                   </button>

  //                   {openUpdateModal && editingStudent && (
  //                     <UpdateStudentModal
  //                       isOpen={openUpdateModal}
  //                       onClose={() => {
  //                         setOpenUpdateModal(false);
  //                         setEditingStudent(null);
  //                       }}
  //                       student={editingStudent}
  //                       refetch={refetch}
  //                     />
  //                   )}

  //                   <button
  //                     onClick={() => handleDeleteStudent(student._id)}
  //                     className="text-red-600 hover:text-red-800"
  //                     title="Delete"
  //                   >
  //                     <Trash2 size={18} />
  //                   </button>
  //                 </div>
  //               </td>
  //             </tr>
  //           ))
  //         ) : (
  //           <tr>
  //             <td colSpan="7" className="border px-4 py-2 text-center">
  //               No students found.
  //             </td>
  //           </tr>
  //         )}
  //       </tbody>
  //     </table> */}

  //     {/* Students Table */}
  //     <div className="rounded-xl overflow-hidden border border-gray-300 shadow-sm">
  //       <table className="w-full border-collapse">
  //         <thead className="bg-gray-100">
  //           <tr>
  //             <th className="border px-4 py-2 text-left">Student ID</th>
  //             <th className="border px-4 py-2 text-left">Name</th>
  //             <th className="border px-4 py-2 text-left">Standard</th>
  //             <th className="border px-4 py-2 text-left">Division</th>
  //             <th className="border px-4 py-2 text-left">House</th>
  //             <th className="border px-4 py-2 text-left">Email</th>
  //             <th className="border px-4 py-2 text-center w-[150px]">
  //               Actions
  //             </th>
  //           </tr>
  //         </thead>
  //         <tbody>
  //           {paginatedStudents && paginatedStudents.length > 0 ? (
  //             paginatedStudents.map((student, index) => (
  //               <tr key={student._id} className="hover:bg-gray-50">
  //                 <td className="border px-4 py-2">STU00{index + 1}</td>
  //                 <td className="border px-4 py-2">{student.name}</td>
  //                 <td className="border px-4 py-2">{student.standard}</td>
  //                 <td className="border px-4 py-2">{student.division}</td>
  //                 <td className="border px-4 py-2">
  //                   <span
  //                     className={`px-2 py-1 rounded text-white ${
  //                       student.house === "Red"
  //                         ? "bg-red-500"
  //                         : student.house === "Blue"
  //                         ? "bg-blue-500"
  //                         : student.house === "Green"
  //                         ? "bg-green-500"
  //                         : "bg-gray-500"
  //                     }`}
  //                   >
  //                     {student.house} House
  //                   </span>
  //                 </td>
  //                 <td className="border px-4 py-2">{student.email}</td>
  //                 <td className="border px-4 py-2">
  //                   <div className="flex items-center justify-center gap-3">
  //                     <button
  //                       onClick={() => {
  //                         setEditingStudent(student);
  //                         setOpenUpdateModal(true);
  //                       }}
  //                       className="text-green-600 hover:text-green-800"
  //                       title="Edit"
  //                     >
  //                       <Edit size={18} />
  //                     </button>

  //                     {openUpdateModal && editingStudent && (
  //                       <UpdateStudentModal
  //                         isOpen={openUpdateModal}
  //                         onClose={() => {
  //                           setOpenUpdateModal(false);
  //                           setEditingStudent(null);
  //                         }}
  //                         student={editingStudent}
  //                         refetch={refetch}
  //                       />
  //                     )}

  //                     <button
  //                       onClick={() => handleDeleteStudent(student._id)}
  //                       className="text-red-600 hover:text-red-800"
  //                       title="Delete"
  //                     >
  //                       <Trash2 size={18} />
  //                     </button>
  //                   </div>
  //                 </td>
  //               </tr>
  //             ))
  //           ) : (
  //             <tr>
  //               <td colSpan="7" className="border px-4 py-2 text-center">
  //                 No students found.
  //               </td>
  //             </tr>
  //           )}
  //         </tbody>
  //       </table>
  //     </div>

  //     {/* Pagination */}
  //     {totalPages > 1 && (
  //       <div className="flex justify-end gap-2 mt-4">
  //         <button
  //           disabled={currentPage === 1}
  //           onClick={() => setCurrentPage((p) => p - 1)}
  //           className="px-3 py-1 border rounded disabled:opacity-50"
  //         >
  //           Previous
  //         </button>
  //         {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
  //           <button
  //             key={page}
  //             onClick={() => setCurrentPage(page)}
  //             className={`px-3 py-1 border rounded ${
  //               currentPage === page ? "bg-blue-500 text-white" : ""
  //             }`}
  //           >
  //             {page}
  //           </button>
  //         ))}
  //         <button
  //           disabled={currentPage === totalPages}
  //           onClick={() => setCurrentPage((p) => p + 1)}
  //           className="px-3 py-1 border rounded disabled:opacity-50"
  //         >
  //           Next
  //         </button>
  //       </div>
  //     )}

  //     {/* Add Student Modal */}
  //     {openStudentModal && (
  //       <AddStudentModal
  //         isOpen={openStudentModal}
  //         onClose={() => setOpenStudentModal(false)}
  //       />
  //     )}
  //   </div>
  // );

  return (
    <div className="p-6 mt-4 bg-gray-50 min-h-screen">
      <h2 className="text-2xl font-semibold mb-6 text-gray-800">Students</h2>

      {/* Top Buttons */}
      <div className="flex flex-wrap gap-3 mb-5">
        <button
          onClick={() => setOpenStudentModal(true)}
          className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
        >
          + Add Student
        </button>
        <button
          onClick={handleExportXLS}
          className="flex items-center gap-2 bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition"
        >
          Export XLS
        </button>
        <button
          onClick={handleExportPDF}
          className="flex items-center gap-2 bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition"
        >
          Export PDF
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white p-4 rounded-xl shadow-sm mb-5 flex flex-wrap gap-3 items-center border border-gray-200">
        <input
          type="text"
          placeholder="Search students..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border border-gray-300 px-3 py-2 rounded-lg w-1/3 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
        <select
          value={filterStandard}
          onChange={(e) => setFilterStandard(e.target.value)}
          className="border border-gray-300 px-3 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
        >
          <option value="">All Standards</option>
          <option value="Grade 4">Grade 4</option>
          <option value="Grade 5">Grade 5</option>
          <option value="Grade 6">Grade 6</option>
        </select>
        <select
          value={filterDivision}
          onChange={(e) => setFilterDivision(e.target.value)}
          className="border border-gray-300 px-3 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
        >
          <option value="">All Divisions</option>
          <option value="A">A</option>
          <option value="B">B</option>
          <option value="C">C</option>
        </select>
        <select
          value={filterHouse}
          onChange={(e) => setFilterHouse(e.target.value)}
          className="border border-gray-300 px-3 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
        >
          <option value="">All Houses</option>
          <option value="Red">Red House</option>
          <option value="Blue">Blue House</option>
          <option value="Green">Green House</option>
          <option value="White">White House</option>
        </select>
      </div>

      {/* Students Table */}
      <div className="bg-white rounded-xl overflow-hidden border border-gray-200 shadow-sm">
        <table className="w-full border-collapse text-sm">
          <thead className="bg-gray-100 text-gray-700">
            <tr>
              <th className="px-4 py-3 text-left font-medium">Student ID</th>
              <th className="px-4 py-3 text-left font-medium">Name</th>
              <th className="px-4 py-3 text-left font-medium">Standard</th>
              <th className="px-4 py-3 text-left font-medium">Division</th>
              <th className="px-4 py-3 text-left font-medium">House</th>
              <th className="px-4 py-3 text-left font-medium">Email</th>
              <th className="px-4 py-3 text-center font-medium w-[120px]">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="text-gray-800">
            {paginatedStudents && paginatedStudents.length > 0 ? (
              paginatedStudents.map((student, index) => (
                <tr
                  key={student._id}
                  className="hover:bg-gray-50 transition-colors"
                >
                  <td className="px-4 py-3 border-t">STU00{index + 1}</td>
                  <td className="px-4 py-3 border-t flex items-center gap-2">
                    <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center text-xs font-medium text-gray-600">
                      {student.name.charAt(0)}
                    </div>
                    {student.name}
                  </td>
                  <td className="px-4 py-3 border-t">{student.standard}</td>
                  <td className="px-4 py-3 border-t">{student.division}</td>
                  <td className="px-4 py-3 border-t">
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-medium ${
                        student.house === "Red"
                          ? "bg-red-100 text-red-700"
                          : student.house === "Blue"
                          ? "bg-blue-100 text-blue-700"
                          : student.house === "Green"
                          ? "bg-green-100 text-green-700"
                          : "bg-gray-100 text-gray-700"
                      }`}
                    >
                      {student.house} House
                    </span>
                  </td>
                  <td className="px-4 py-3 border-t text-gray-600">
                    {student.email}
                  </td>
                  <td className="px-4 py-3 border-t text-center">
                    <div className="flex justify-center gap-3">
                      <button
                        onClick={() => {
                          setEditingStudent(student);
                          setOpenUpdateModal(true);
                        }}
                        className="text-blue-600 hover:text-blue-800"
                        title="Edit"
                      >
                        <Edit size={16} />
                      </button>

                      <button
                        onClick={() => handleDeleteStudent(student._id)}
                        className="text-red-600 hover:text-red-800"
                        title="Delete"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="7" className="text-center py-4 text-gray-500">
                  No students found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex justify-between items-center mt-4 text-sm text-gray-600">
          <p>
            Showing {(currentPage - 1) * itemsPerPage + 1}–
            {Math.min(currentPage * itemsPerPage, filteredStudents?.length)} of{" "}
            {filteredStudents?.length} results
          </p>
          <div className="flex gap-2">
            <button
              disabled={currentPage === 1}
              onClick={() => setCurrentPage((p) => p - 1)}
              className="px-3 py-1 border rounded-lg disabled:opacity-50 hover:bg-gray-100"
            >
              Previous
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <button
                key={page}
                onClick={() => setCurrentPage(page)}
                className={`px-3 py-1 border rounded-lg ${
                  currentPage === page
                    ? "bg-blue-500 text-white border-blue-500"
                    : "hover:bg-gray-100"
                }`}
              >
                {page}
              </button>
            ))}
            <button
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage((p) => p + 1)}
              className="px-3 py-1 border rounded-lg disabled:opacity-50 hover:bg-gray-100"
            >
              Next
            </button>
          </div>
        </div>
      )}

      {/* Add Student Modal */}
      {openStudentModal && (
        <AddStudentModal
          isOpen={openStudentModal}
          onClose={() => setOpenStudentModal(false)}
        />
      )}

      {/* Update Student Modal */}
      {openUpdateModal && editingStudent && (
        <UpdateStudentModal
          isOpen={openUpdateModal}
          onClose={() => {
            setOpenUpdateModal(false);
            setEditingStudent(null);
          }}
          student={editingStudent}
          refetch={refetch}
        />
      )}
    </div>
  );
};

export default Student;
