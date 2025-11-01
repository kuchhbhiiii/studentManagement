import mongoose from "mongoose";

const studentSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    aadharNumber: { type: String, required: true, unique: true },
    dob: { type: Date, required: true },
    fatherAadhar: { type: String, required: true },
    motherAadhar: { type: String, required: true },
    address: { type: String, required: true },
    bloodGroup: {
      type: String,
      enum: ["A+", "A-", "B+", "B-", "O+", "O-", "AB+", "AB-"],
      required: true,
    },
    gender: { type: String, enum: ["Male", "Female", "Other"], required: true },
    category: {
      type: String,
      enum: ["General", "OBC", "SC", "ST"],
      required: true,
    },
    religion: { type: String, required: true },
    placeOfBirthCity: { type: String, required: true },
    placeOfBirthState: { type: String, required: true },
    placeOfBirthCountry: { type: String, required: true, default: "India" },
    standard: { type: String, required: true },
    division: { type: String, required: true },
    house: {
      type: String,
      enum: ["Green", "Red", "Blue", "White"],
      required: true,
    },
    primaryContact: { type: String, required: true },
    email: { type: String, required: true, unique: true, lowercase: true },
  },
  { timestamps: true }
);

const Student = mongoose.model("Student", studentSchema);
export default Student;
