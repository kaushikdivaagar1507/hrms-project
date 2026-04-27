// models/Attendance.js
const schema = new mongoose.Schema({
  employeeId: String,
  date: String,
  status: String, // Present / Absent
});