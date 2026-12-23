// Get Students
const students = JSON.parse(
    localStorage.getItem("uafStudents") || "[]"
);

// Get Courses
const courses = JSON.parse(
    localStorage.getItem("uafCourses") || "[]"
);

// Get Attendance Records
const attendance = JSON.parse(
    localStorage.getItem("uafAttendance") || "[]"
);

// Get Results
const results = JSON.parse(
    localStorage.getItem("uafResults") || "[]"
);

// Display Total Students
document.getElementById("totalStudents").textContent =
    students.length;

// Display Total Courses
document.getElementById("totalCourses").textContent =
    courses.length;

// Display Total Attendance
document.getElementById("totalAttendance").textContent =
    attendance.length;

// Display Total Results
document.getElementById("totalResults").textContent =
    results.length;