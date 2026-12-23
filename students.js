let students = JSON.parse(
    localStorage.getItem("uafStudents") || "[]"
);

const form = document.getElementById("studentForm");
const table = document.getElementById("studentTable");
const search = document.getElementById("searchStudent");

function saveData() {
    localStorage.setItem(
        "uafStudents",
        JSON.stringify(students)
    );
}

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}

function displayStudents(list = students) {

    table.innerHTML = "";

    document.getElementById("totalStudents").textContent =
        students.length;

    if (list.length === 0) {
        table.innerHTML = `
            <tr>
                <td colspan="7">No students found.</td>
            </tr>
        `;
        return;
    }

    list.forEach(student => {

        const index = students.indexOf(student);

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${escapeHTML(student.name)}</td>
            <td>${escapeHTML(student.reg)}</td>
            <td>${escapeHTML(student.email)}</td>
            <td>${escapeHTML(student.department)}</td>
            <td>${escapeHTML(student.semester)}</td>
            <td>${escapeHTML(student.phone)}</td>
            <td>
                <button class="edit-btn" data-action="edit"
                data-index="${index}">Edit</button>

                <button class="delete-btn" data-action="delete"
                data-index="${index}">Delete</button>
            </td>
        `;

        table.appendChild(row);
    });
}

// ADD STUDENT
form.addEventListener("submit", function(event) {

    event.preventDefault();

    const student = {
        name: document.getElementById("studentName").value.trim(),
        reg: document.getElementById("regNumber").value.trim(),
        email: document.getElementById("email").value.trim(),
        department: document.getElementById("department").value,
        semester: document.getElementById("semester").value,
        phone: document.getElementById("phone").value.trim()
    };

    const editIndex = document.getElementById("editIndex").value;

    if (editIndex === "") {
        students.push(student);
        alert("Student added successfully!");
    } else {
        students[Number(editIndex)] = student;
        alert("Student updated successfully!");
    }

    saveData();
    form.reset();
    resetForm();
    displayStudents();
});

// EDIT AND DELETE
table.addEventListener("click", function(event) {

    const button = event.target.closest("button");

    if (!button) return;

    const index = Number(button.dataset.index);

    if (button.dataset.action === "edit") {

        const student = students[index];

        document.getElementById("studentName").value = student.name;
        document.getElementById("regNumber").value = student.reg;
        document.getElementById("email").value = student.email;
        document.getElementById("department").value = student.department;
        document.getElementById("semester").value = student.semester;
        document.getElementById("phone").value = student.phone;

        document.getElementById("editIndex").value = index;
        document.getElementById("formTitle").textContent = "Edit Student";
        document.getElementById("saveButton").textContent = "Update Student";
        document.getElementById("cancelButton").hidden = false;

        window.scrollTo({ top: 0, behavior: "smooth" });
    }

    if (button.dataset.action === "delete") {

        if (confirm("Are you sure you want to delete this student?")) {
            students.splice(index, 1);
            saveData();
            displayStudents();
            resetForm();
        }
    }
});

// SEARCH STUDENT
search.addEventListener("input", function() {

    const query = search.value.toLowerCase();

    const filtered = students.filter(student =>
        Object.values(student).some(value =>
            value.toLowerCase().includes(query)
        )
    );

    displayStudents(filtered);
});

// CANCEL EDIT
document.getElementById("cancelButton")
.addEventListener("click", function() {

    form.reset();
    resetForm();
});

function resetForm() {
    document.getElementById("editIndex").value = "";
    document.getElementById("formTitle").textContent = "Add New Student";
    document.getElementById("saveButton").textContent = "Add Student";
    document.getElementById("cancelButton").hidden = true;
}

displayStudents();