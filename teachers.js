let teachers = JSON.parse(
    localStorage.getItem("uafTeachers") || "[]"
);

const form = document.getElementById("teacherForm");
const table = document.getElementById("teacherTable");
const search = document.getElementById("searchTeacher");

// SAVE DATA
function saveData() {
    localStorage.setItem(
        "uafTeachers",
        JSON.stringify(teachers)
    );
}

// SAFE HTML
function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}

// DISPLAY TEACHERS
function displayTeachers(list = teachers) {

    table.innerHTML = "";

    document.getElementById("totalTeachers").textContent =
        teachers.length;

    if (list.length === 0) {
        table.innerHTML = `
            <tr>
                <td colspan="7">No teachers found.</td>
            </tr>
        `;
        return;
    }

    list.forEach(teacher => {

        const index = teachers.indexOf(teacher);

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${escapeHTML(teacher.id)}</td>
            <td>${escapeHTML(teacher.name)}</td>
            <td>${escapeHTML(teacher.email)}</td>
            <td>${escapeHTML(teacher.department)}</td>
            <td>${escapeHTML(teacher.qualification)}</td>
            <td>${escapeHTML(teacher.phone)}</td>
            <td>
                <button class="edit-btn"
                data-action="edit"
                data-index="${index}">Edit</button>

                <button class="delete-btn"
                data-action="delete"
                data-index="${index}">Delete</button>
            </td>
        `;

        table.appendChild(row);
    });
}

// ADD OR UPDATE TEACHER
form.addEventListener("submit", function(event) {

    event.preventDefault();

    const teacher = {
        id: document.getElementById("teacherId").value.trim(),
        name: document.getElementById("teacherName").value.trim(),
        email: document.getElementById("teacherEmail").value.trim(),
        department: document.getElementById("department").value,
        qualification: document.getElementById("qualification").value,
        phone: document.getElementById("teacherPhone").value.trim()
    };

    const editIndex = document.getElementById("editIndex").value;

    // Duplicate ID check
    const duplicate = teachers.some((item, index) =>
        item.id.toLowerCase() === teacher.id.toLowerCase() &&
        String(index) !== editIndex
    );

    if (duplicate) {
        alert("This Teacher ID already exists!");
        return;
    }

    if (editIndex === "") {

        teachers.push(teacher);
        alert("Teacher added successfully!");

    } else {

        teachers[Number(editIndex)] = teacher;
        alert("Teacher updated successfully!");

    }

    saveData();
    form.reset();
    resetForm();
    displayTeachers();
});

// EDIT AND DELETE
table.addEventListener("click", function(event) {

    const button = event.target.closest("button");

    if (!button) return;

    const index = Number(button.dataset.index);

    if (button.dataset.action === "edit") {

        const teacher = teachers[index];

        document.getElementById("teacherId").value = teacher.id;
        document.getElementById("teacherName").value = teacher.name;
        document.getElementById("teacherEmail").value = teacher.email;
        document.getElementById("department").value = teacher.department;
        document.getElementById("qualification").value = teacher.qualification;
        document.getElementById("teacherPhone").value = teacher.phone;

        document.getElementById("editIndex").value = index;

        document.getElementById("formTitle").textContent =
            "Edit Teacher";

        document.getElementById("saveButton").textContent =
            "Update Teacher";

        document.getElementById("cancelButton").hidden = false;

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    }

    if (button.dataset.action === "delete") {

        if (confirm("Are you sure you want to delete this teacher?")) {

            teachers.splice(index, 1);

            saveData();
            displayTeachers();
            resetForm();

        }
    }
});

// SEARCH TEACHER
search.addEventListener("input", function() {

    const query = search.value.toLowerCase();

    const filtered = teachers.filter(teacher =>
        Object.values(teacher).some(value =>
            value.toLowerCase().includes(query)
        )
    );

    displayTeachers(filtered);
});

// CANCEL EDIT
document.getElementById("cancelButton")
.addEventListener("click", function() {

    form.reset();
    resetForm();

});

// RESET FORM
function resetForm() {

    document.getElementById("editIndex").value = "";

    document.getElementById("formTitle").textContent =
        "Add New Teacher";

    document.getElementById("saveButton").textContent =
        "Add Teacher";

    document.getElementById("cancelButton").hidden = true;

}

// INITIAL DISPLAY
displayTeachers();