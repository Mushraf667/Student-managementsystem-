
const API = "http://localhost:9991";

let students = [];

const form = document.getElementById("studentForm");
const table = document.getElementById("studentTable");

// GET all students
async function loadStudents() {
    try {
        const response = await fetch(API + "/");

        if (!response.ok) {
            throw new Error("Unable to fetch students");
        }

        students = await response.json();

        displayStudents(students);

    } catch (error) {
        alert("Error: " + error.message);
    }
}

// Display students
function displayStudents(data) {
    table.innerHTML = "";

    if (data.length === 0) {
        table.innerHTML =
            "<tr><td colspan='9'>No students found</td></tr>";
        return;
    }

    data.forEach(student => {
        const row = document.createElement("tr");

        const admissionDate = String(student.admission_date || "");
        const formattedDate = /^\d{8}$/.test(admissionDate)
            ? admissionDate.slice(0, 4) + "-" +
              admissionDate.slice(4, 6) + "-" +
              admissionDate.slice(6, 8)
            : admissionDate;

        row.innerHTML = `
            <td>${student.id}</td>
            <td>${student.student_name ?? ""}</td>
            <td>${student.email ?? ""}</td>
            <td>${student.phone_number ?? ""}</td>
            <td>${student.department ?? ""}</td>
            <td>${student.year ?? ""}</td>
            <td>${formattedDate}</td>
            <td>${student.fee_status ?? ""}</td>
            <td>
                <button class="edit"
                    onclick="editStudent(${student.id})">
                    Edit
                </button>

                <button class="delete"
                    onclick="deleteStudent(${student.id})">
                    Delete
                </button>
            </td>
        `;

        table.appendChild(row);
    });
}

// POST - Add student
form.addEventListener("submit", async function(event) {
    event.preventDefault();

    const id = document.getElementById("editingId").value;

    const date = document.getElementById("admission_date").value;

    const student = {
        student_name: document.getElementById("student_name").value,
        email: document.getElementById("email").value,
        phone_number: Number(
            document.getElementById("phone_number").value
        ),
        department: document.getElementById("department").value,
        year: Number(document.getElementById("year").value),
        admission_date: Number(date.replaceAll("-", "")),
        fee_status: document.getElementById("fee_status").value
    };

    try {
        let response;

        if (id) {
            // PUT - Update student
            response = await fetch(API + "/" + id, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(student)
            });
        } else {
            // POST - Add student
            response = await fetch(API + "/add", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(student)
            });
        }

        if (!response.ok) {
            throw new Error(await response.text());
        }

        alert(id ? "Student updated successfully" :
            "Student added successfully");

        form.reset();
        resetForm();

        loadStudents();

    } catch (error) {
        alert("Error: " + error.message);
    }
});

// Edit student
function editStudent(id) {
    const student = students.find(s => s.id === id);

    if (!student) return;

    document.getElementById("editingId").value = student.id;
    document.getElementById("student_name").value =
        student.student_name ?? "";
    document.getElementById("email").value =
        student.email ?? "";
    document.getElementById("phone_number").value =
        student.phone_number ?? "";
    document.getElementById("department").value =
        student.department ?? "";
    document.getElementById("year").value =
        student.year ?? "";
    document.getElementById("fee_status").value =
        student.fee_status ?? "";

    const date = String(student.admission_date ?? "");

    document.getElementById("admission_date").value =
        /^\d{8}$/.test(date)
            ? date.slice(0, 4) + "-" +
              date.slice(4, 6) + "-" +
              date.slice(6, 8)
            : "";

    document.getElementById("formTitle").textContent =
        "Update Student";

    document.getElementById("submitBtn").textContent =
        "Update Student";

    document.getElementById("cancelBtn").classList.remove("hidden");

    window.scrollTo(0, 0);
}

// DELETE student
async function deleteStudent(id) {
    if (!confirm("Are you sure you want to delete this student?")) {
        return;
    }

    try {
        const response = await fetch(API + "/" + id, {
            method: "DELETE"
        });

        if (!response.ok) {
            throw new Error(await response.text());
        }

        alert("Student deleted successfully");

        loadStudents();

    } catch (error) {
        alert("Error: " + error.message);
    }
}

// Search students
document.getElementById("search").addEventListener("input", function() {
    const value = this.value.toLowerCase();

    const filtered = students.filter(student =>
        String(student.student_name ?? "").toLowerCase().includes(value) ||
        String(student.email ?? "").toLowerCase().includes(value) ||
        String(student.department ?? "").toLowerCase().includes(value)
    );

    displayStudents(filtered);
});

// Reset form
function resetForm() {
    document.getElementById("editingId").value = "";

    document.getElementById("formTitle").textContent =
        "Add Student";

    document.getElementById("submitBtn").textContent =
        "Add Student";

    document.getElementById("cancelBtn").classList.add("hidden");
}

document.getElementById("cancelBtn").addEventListener("click", function() {
    form.reset();
    resetForm();
});

// Load students when page opens
loadStudents();
