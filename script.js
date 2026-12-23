document.getElementById("loginForm").addEventListener("submit", function(event) {

    event.preventDefault();

    const studentId = document.getElementById("studentId").value.trim();
    const password = document.getElementById("password").value;

    // Get registered accounts
    const accounts = JSON.parse(localStorage.getItem("uafAccounts") || "[]");

    // Check Student ID and Password
    const student = accounts.find(account =>
        account.studentId.toLowerCase() === studentId.toLowerCase() &&
        account.password === password
    );

    if (student) {

        alert("Login Successful! Welcome " + student.fullName);
        localStorage.setItem("currentStudentId", student.studentId);
        window.location.href = "dashboard.html";

    } else {

        alert("Invalid Student ID or Password!");

    }

});