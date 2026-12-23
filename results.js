// Get Registered Students
const students = JSON.parse(
    localStorage.getItem("uafStudents") || "[]"
);

// Get Result Records
let results = JSON.parse(
    localStorage.getItem("uafResults") || "[]"
);


// Find Registered Student
function findStudent() {

    const studentId = document
        .getElementById("studentId")
        .value.trim();

    const studentName = document.getElementById("studentName");

    const student = students.find(s =>
        String(s.reg || s.studentId || "")
        .trim()
        .toLowerCase() === studentId.toLowerCase()
    );

    if (student) {

        studentName.value =
            student.name || student.fullName || "";

    } else {

        studentName.value = "";

    }

}


// Calculate Grade
function calculateGrade(percentage) {

    if (percentage >= 80) return "A";
    if (percentage >= 70) return "B";
    if (percentage >= 60) return "C";
    if (percentage >= 50) return "D";

    return "F";
}


// Save Result
document.getElementById("resultForm")
.addEventListener("submit", function(event) {

    event.preventDefault();

    const studentId = document
        .getElementById("studentId")
        .value.trim();

    const studentName = document
        .getElementById("studentName")
        .value.trim();

    const courseName = document
        .getElementById("courseName")
        .value.trim();

    const totalMarks = Number(
        document.getElementById("totalMarks").value
    );

    const obtainedMarks = Number(
        document.getElementById("obtainedMarks").value
    );


    // Verify Student ID
    const registeredStudent = students.find(s =>
        String(s.reg || s.studentId || "")
        .trim()
        .toLowerCase() === studentId.toLowerCase()
    );

    if (!registeredStudent) {

        alert("Invalid Student ID! Student is not registered.");

        return;
    }


    // Verify Student Name
    const correctName =
        registeredStudent.name || registeredStudent.fullName || "";

    if (studentName !== correctName) {

        alert("Invalid Student Information!");

        return;
    }


    // Validate Marks
    if (
        !courseName ||
        totalMarks <= 0 ||
        obtainedMarks < 0 ||
        obtainedMarks > totalMarks
    ) {

        alert("Please enter valid course name and marks!");

        return;
    }


    // Calculate Result
    const percentage =
        (obtainedMarks / totalMarks) * 100;

    const grade = calculateGrade(percentage);

    const status =
        percentage >= 50 ? "Pass" : "Fail";


    // Create Result
    const result = {

        studentId: studentId,
        studentName: correctName,
        courseName: courseName,
        totalMarks: totalMarks,
        obtainedMarks: obtainedMarks,
        percentage: percentage.toFixed(2),
        grade: grade,
        status: status

    };


    // Save Result
    results.push(result);

    localStorage.setItem(
        "uafResults",
        JSON.stringify(results)
    );

    alert("Result Saved Successfully!");

    document.getElementById("resultForm").reset();

    displayResults();

});


// Display Results
function displayResults() {

    const table = document.getElementById("resultsTable");

    table.innerHTML = "";

    if (results.length === 0) {

        table.innerHTML = `
            <tr>
                <td colspan="9">No results found.</td>
            </tr>
        `;

        return;
    }


    results.forEach((result, index) => {

        const statusClass =
            result.status === "Pass" ? "pass" : "fail";

        table.innerHTML += `

            <tr>

                <td>${result.studentId}</td>

                <td>${result.studentName}</td>

                <td>${result.courseName}</td>

                <td>${result.totalMarks}</td>

                <td>${result.obtainedMarks}</td>

                <td>${result.percentage}%</td>

                <td>${result.grade}</td>

                <td class="${statusClass}">
                    ${result.status}
                </td>

                <td>
                    <button
                        class="delete-btn"
                        onclick="deleteResult(${index})">
                        Delete
                    </button>
                </td>

            </tr>

        `;

    });

}


// Delete Result
function deleteResult(index) {

    if (confirm("Are you sure you want to delete this result?")) {

        results.splice(index, 1);

        localStorage.setItem(
            "uafResults",
            JSON.stringify(results)
        );

        displayResults();

    }

}


// Load Existing Results
displayResults();