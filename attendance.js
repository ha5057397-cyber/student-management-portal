const students = JSON.parse(
    localStorage.getItem("uafStudents") || "[]"
);

const attendanceDate = document.getElementById("attendanceDate");

attendanceDate.value = new Date().toISOString().split("T")[0];


// Load Registered Students
function loadStudents() {

    const table = document.getElementById("attendanceTable");

    table.innerHTML = "";

    if (students.length === 0) {

        table.innerHTML = `
            <tr>
                <td colspan="5">No students registered yet.</td>
            </tr>
        `;

        return;
    }

    students.forEach((student, index) => {

        table.innerHTML += `
            <tr>
                <td>${student.reg || student.studentId || ""}</td>

                <td>${student.name || student.fullName || ""}</td>

                <td>${student.department || ""}</td>

                <td>${student.semester || ""}</td>

                <td>
                    <select
                        id="status-${index}"
                        class="status-select present-status"
                        onchange="updateStatusColor(this)">

                        <option value="Present">Present</option>
                        <option value="Absent">Absent</option>

                    </select>
                </td>
            </tr>
        `;

    });

}


// Change Status Color
function updateStatusColor(select) {

    select.classList.remove(
        "present-status",
        "absent-status"
    );

    if (select.value === "Present") {

        select.classList.add("present-status");

    } else {

        select.classList.add("absent-status");

    }

}


// Save Attendance
function saveAttendance() {

    const date = attendanceDate.value;

    if (!date) {

        alert("Please select attendance date!");

        return;
    }

    if (students.length === 0) {

        alert("No registered students found!");

        return;
    }

    const records = JSON.parse(
        localStorage.getItem("uafAttendance") || "[]"
    );

    students.forEach((student, index) => {

        const status = document.getElementById(
            `status-${index}`
        ).value;

        const studentId = student.reg || student.studentId || "";

        const newRecord = {

            date: date,

            studentId: studentId,

            studentName: student.name || student.fullName || "",

            status: status

        };

        const existingIndex = records.findIndex(record =>
            record.studentId === studentId &&
            record.date === date
        );

        if (existingIndex !== -1) {

            records[existingIndex] = newRecord;

        } else {

            records.push(newRecord);

        }

    });

    localStorage.setItem(
        "uafAttendance",
        JSON.stringify(records)
    );

    alert("Attendance Saved Successfully!");

    loadRecords();

}


// Load Attendance Records
function loadRecords() {

    const records = JSON.parse(
        localStorage.getItem("uafAttendance") || "[]"
    );

    const table = document.getElementById("recordsTable");

    table.innerHTML = "";

    if (records.length === 0) {

        table.innerHTML = `
            <tr>
                <td colspan="4">No attendance records found.</td>
            </tr>
        `;

        return;
    }

    records.forEach(record => {

        const statusClass =
            record.status === "Present"
            ? "present-status"
            : "absent-status";

        table.innerHTML += `
            <tr>

                <td>${record.date}</td>

                <td>${record.studentId}</td>

                <td>${record.studentName}</td>

                <td>
                    <span class="status-select ${statusClass}">
                        ${record.status}
                    </span>
                </td>

            </tr>
        `;

    });

}


// Start Attendance Module
loadStudents();
loadRecords();