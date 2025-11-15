const api = "https://690ee996bd0fefc30a060465.mockapi.io/students";

let allStudents = []; // local cache

// Fetch all students
async function fetchStudents() {
    const res = await fetch(api);
    allStudents = await res.json();
    renderTable(allStudents);
}

// Add Student
document.getElementById("studentForm").addEventListener("submit", async (e) => {
    e.preventDefault();

    const student = {
        name: document.getElementById("name").value,
        rollNo: document.getElementById("rollNo").value,
        className: document.getElementById("className").value,
       
    };

    await fetch(api, {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify(student)
    });

    e.target.reset();
    fetchStudents();
});

// ---------------------------
// INLINE EDIT MODE
// ---------------------------
function editStudent(id) {
    const nameCell = document.querySelector(`.name-${id}`);
    const rollCell = document.querySelector(`.roll-${id}`);
    const classCell = document.querySelector(`.class-${id}`);
    const actionCell = document.querySelector(`.actions-${id}`);

    const name = nameCell.textContent;
    const roll = rollCell.textContent;
    const className = classCell.textContent;

    nameCell.innerHTML = `<input class="form-control" id="edit-name-${id}" value="${name}">`;
    rollCell.innerHTML = `<input class="form-control" id="edit-roll-${id}" value="${roll}">`;
    classCell.innerHTML = `<input class="form-control" id="edit-class-${id}" value="${className}">`;

    actionCell.innerHTML = `
        <button class="btn btn-sm btn-success me-1" onclick="saveStudent('${id}')">Save</button>
        <button class="btn btn-sm btn-secondary" onclick="fetchStudents()">Cancel</button>
    `;
}

// ---------------------------
// SAVE AFTER EDITING
// ---------------------------
async function saveStudent(id) {
    const updated = {
        name: document.getElementById(`edit-name-${id}`).value,
        rollNo: document.getElementById(`edit-roll-${id}`).value,
        className: document.getElementById(`edit-class-${id}`).value
    };

    await fetch(`${api}/${id}`, {
        method: "PUT",
        headers: {"Content-Type":"application/json"},
        body: JSON.stringify(updated)
    });

    fetchStudents();
}

// Delete Student
async function deleteStudent(id) {
    if (confirm("Are you sure?")) {
        await fetch(`${api}/${id}`, { method: "DELETE" });
        fetchStudents();
    }
}

// Search
document.getElementById("search").addEventListener("keyup", function () {
    const q = this.value.toLowerCase();
    const filtered = allStudents.filter(s =>
        s.name.toLowerCase().includes(q) ||
        s.rollNo.includes(q)
    );
    renderTable(filtered);
});

// Render Table
function renderTable(data) {
    const tbody = document.querySelector("#studentTable tbody");
    tbody.innerHTML = "";

    data.forEach(s => {
        const row = document.createElement("tr");

        row.innerHTML = `
            <td class="name-${s.id}">${s.name}</td>
            <td class="roll-${s.id}">${s.rollNo}</td>
            <td class="class-${s.id}">${s.className}</td>

            <td class="actions-${s.id}">
                <button class="btn btn-sm btn-warning me-1" onclick="editStudent('${s.id}')">Edit</button>
                <button class="btn btn-sm btn-dark" onclick="deleteStudent('${s.id}')">Delete</button>
            </td>
        `

        tbody.appendChild(row);
    })
}

// Initial load
fetchStudents();
