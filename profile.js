// Get Registered Accounts
const accounts = JSON.parse(
    localStorage.getItem("uafAccounts") || "[]"
);

// Get Current Logged In Student ID
const currentStudentId = localStorage.getItem("currentStudentId");

// Find Current Student
const student = accounts.find(account =>
    String(account.studentId).trim() ===
    String(currentStudentId || "").trim()
);

// Display Profile
if (student) {

    document.getElementById("profileName").textContent =
        student.fullName;

    document.getElementById("profileId").textContent =
        student.studentId;

    document.getElementById("fullName").textContent =
        student.fullName;

    document.getElementById("studentId").textContent =
        student.studentId;

    document.getElementById("email").textContent =
        student.email;

    document.getElementById("phone").textContent =
        student.phone;

    document.getElementById("department").textContent =
        student.department;

    document.getElementById("semester").textContent =
        student.semester;

} else {

    document.getElementById("profileMessage").textContent =
        "Profile not found. Please login first.";

}