let courses = JSON.parse(
    localStorage.getItem("uafCourses") || "[]"
);

const form = document.getElementById("courseForm");
const table = document.getElementById("courseTable");
const search = document.getElementById("searchCourse");

// SAVE DATA
function saveData() {
    localStorage.setItem(
        "uafCourses",
        JSON.stringify(courses)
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

// DISPLAY COURSES
function displayCourses(list = courses) {

    table.innerHTML = "";

    document.getElementById("totalCourses").textContent =
        courses.length;

    if (list.length === 0) {
        table.innerHTML = `
            <tr>
                <td colspan="7">No courses found.</td>
            </tr>
        `;
        return;
    }

    list.forEach(course => {

        const index = courses.indexOf(course);

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${escapeHTML(course.code)}</td>
            <td>${escapeHTML(course.name)}</td>
            <td>${escapeHTML(course.creditHours)}</td>
            <td>${escapeHTML(course.department)}</td>
            <td>${escapeHTML(course.semester)}</td>
            <td>${escapeHTML(course.teacher)}</td>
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

// ADD OR UPDATE COURSE
form.addEventListener("submit", function(event) {

    event.preventDefault();

    const course = {
        code: document.getElementById("courseCode").value.trim(),
        name: document.getElementById("courseName").value.trim(),
        creditHours: document.getElementById("creditHours").value,
        department: document.getElementById("department").value,
        semester: document.getElementById("semester").value,
        teacher: document.getElementById("teacherName").value.trim()
    };

    const editIndex =
        document.getElementById("editIndex").value;

    // DUPLICATE COURSE CODE CHECK
    const duplicate = courses.some((item, index) =>
        item.code.toLowerCase() === course.code.toLowerCase() &&
        String(index) !== editIndex
    );

    if (duplicate) {
        alert("This Course Code already exists!");
        return;
    }

    if (editIndex === "") {

        courses.push(course);
        alert("Course added successfully!");

    } else {

        courses[Number(editIndex)] = course;
        alert("Course updated successfully!");

    }

    saveData();
    form.reset();
    resetForm();
    displayCourses();
});

// EDIT AND DELETE
table.addEventListener("click", function(event) {

    const button = event.target.closest("button");

    if (!button) return;

    const index = Number(button.dataset.index);

    if (button.dataset.action === "edit") {

        const course = courses[index];

        document.getElementById("courseCode").value =
            course.code;

        document.getElementById("courseName").value =
            course.name;

        document.getElementById("creditHours").value =
            course.creditHours;

        document.getElementById("department").value =
            course.department;

        document.getElementById("semester").value =
            course.semester;

        document.getElementById("teacherName").value =
            course.teacher;

        document.getElementById("editIndex").value = index;

        document.getElementById("formTitle").textContent =
            "Edit Course";

        document.getElementById("saveButton").textContent =
            "Update Course";

        document.getElementById("cancelButton").hidden =
            false;

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    }

    if (button.dataset.action === "delete") {

        if (confirm("Are you sure you want to delete this course?")) {

            courses.splice(index, 1);

            saveData();
            displayCourses();
            resetForm();

        }
    }
});

// SEARCH COURSE
search.addEventListener("input", function() {

    const query = search.value.toLowerCase();

    const filtered = courses.filter(course =>
        Object.values(course).some(value =>
            value.toLowerCase().includes(query)
        )
    );

    displayCourses(filtered);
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
        "Add New Course";

    document.getElementById("saveButton").textContent =
        "Add Course";

    document.getElementById("cancelButton").hidden =
        true;
}

// INITIAL DISPLAY
displayCourses();