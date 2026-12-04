// Member 3: Read feature

let students = [];

async function renderTable(search = "") {
  const tbody = document.querySelector("#student-table tbody");
  if (!tbody) return;

  const trimmedSearch = typeof search === "string" ? search.trim() : "";
  const endpoint = trimmedSearch
    ? `read.php?search=${encodeURIComponent(trimmedSearch)}`
    : "read.php";

  try {
    const response = await apiRequest(endpoint, "GET");

    if (!response || !response.success) {
      alert((response && response.message) || "Failed to load students.");
      return;
    }

    students = Array.isArray(response.data) ? response.data : [];
    tbody.innerHTML = "";

    if (students.length === 0) {
      const emptyRow = document.createElement("tr");
      const emptyCell = document.createElement("td");
      emptyCell.colSpan = 4;
      emptyCell.textContent = "No records yet";
      emptyRow.appendChild(emptyCell);
      tbody.appendChild(emptyRow);
      return;
    }

    students.forEach((student) => {
      const row = document.createElement("tr");

      const nameCell = document.createElement("td");
      nameCell.textContent = student.name;

      const courseCell = document.createElement("td");
      courseCell.textContent = student.course;

      const yearCell = document.createElement("td");
      yearCell.textContent = String(student.year_level);

      const actionsCell = document.createElement("td");

      const editBtn = document.createElement("button");
      editBtn.type = "button";
      editBtn.textContent = "Edit";
      editBtn.addEventListener("click", () => {
        if (typeof startEdit === "function") {
          startEdit(student.id);
        }
      });

      const deleteBtn = document.createElement("button");
      deleteBtn.type = "button";
      deleteBtn.textContent = "Delete";
      deleteBtn.addEventListener("click", () => {
        if (typeof deleteStudent === "function") {
          deleteStudent(student.id);
        }
      });

      actionsCell.appendChild(editBtn);
      actionsCell.appendChild(deleteBtn);

      row.appendChild(nameCell);
      row.appendChild(courseCell);
      row.appendChild(yearCell);
      row.appendChild(actionsCell);

      tbody.appendChild(row);
    });
  } catch (error) {
    console.error("Error loading students:", error);
    alert("Could not connect to the server while loading students.");
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const searchInput = document.getElementById("search");
  if (searchInput) {
    searchInput.addEventListener("input", (event) => {
      renderTable(event.target.value);
    });
  }

  renderTable();
});