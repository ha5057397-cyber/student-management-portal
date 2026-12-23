document.getElementById("registerForm").addEventListener("submit", function(event) {

    event.preventDefault();

    const fullName = document.getElementById("fullName").value.trim();
    const studentId = document.getElementById("studentId").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const department = document.getElementById("department").value;
    const semester = document.getElementById("semester").value;
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;

    if (password !== confirmPassword) {
        alert("Passwords do not match!");
        return;
    }

    const accounts = JSON.parse(localStorage.getItem("uafAccounts") || "[]");

    const existingAccount = accounts.find(account =>
        account.studentId.toLowerCase() === studentId.toLowerCase()
    );

    if (existingAccount) {
        alert("This Student ID is already registered!");
        return;
    }

    const newAccount = {
        fullName,
        studentId,
        email,
        phone,
        department,
        semester,
        password
    };

    accounts.push(newAccount);

    localStorage.setItem("uafAccounts", JSON.stringify(accounts));

    const students = JSON.parse(localStorage.getItem("uafStudents") || "[]");

    students.push({
        name: fullName,
        reg: studentId,
        email: email,
        phone: phone,
        department: department,
        semester: semester
    });

    localStorage.setItem("uafStudents", JSON.stringify(students));

    alert("Registration Successful! Please Login.");

    window.location.href = "index.html";

});