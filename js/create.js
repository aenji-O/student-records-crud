

function resetForm() {
  const form = document.getElementById("student-form");
  const idInput = document.getElementById("student-id");
  const saveBtn = document.getElementById("save-btn");
  const cancelBtn = document.getElementById("cancel-btn");

  if (form) form.reset();
  if (idInput) idInput.value = "";
  if (saveBtn) saveBtn.textContent = "Add Student";
  if (cancelBtn) cancelBtn.hidden = true;
}

async function addStudent(student) {
  const name = typeof student?.name === "string" ? student.name.trim() : "";
  const course = typeof student?.course === "string" ? student.course.trim() : "";
  const yearLevel = Number(student?.year_level);

  if (!name || !course) {
    alert("Name and course are required.");
    return false;
  }

  if (!Number.isInteger(yearLevel) || yearLevel < 1 || yearLevel > 5) {
    alert("Year level must be a whole number between 1 and 5.");
    return false;
  }

  try {
    const response = await apiRequest("create.php", "POST", {
      name,
      course,
      year_level: yearLevel,
    });

    if (!response || !response.success) {
      alert((response && response.message) || "Failed to add student.");
      return false;
    }

    resetForm();

    if (typeof renderTable === "function") {
      await renderTable();
    }

    return true;
  } catch (error) {
    console.error("Error adding student:", error);
    alert("Could not connect to the server while adding the student.");
    return false;
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("student-form");
  if (!form) return;

  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const id = document.getElementById("student-id").value.trim();
    const name = document.getElementById("name").value.trim();
    const course = document.getElementById("course").value.trim();
    const yearLevel = Number(document.getElementById("year").value.trim());

    if (!name || !course) {
      alert("Please fill in both the student's name and course.");
      return;
    }

    if (!Number.isInteger(yearLevel) || yearLevel < 1 || yearLevel > 5) {
      alert("Year level must be a whole number between 1 and 5.");
      return;
    }

    const data = {
      name,
      course,
      year_level: yearLevel,
    };

    if (id) {
      if (typeof updateStudent === "function") {
        await updateStudent(id, data);
      } else {
        alert("Update feature is not available yet.");
      }
      return;
    }

    await addStudent(data);
  });
});

// End of create feature