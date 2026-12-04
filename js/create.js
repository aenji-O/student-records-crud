// Used by Create AND Update: puts the form back to "add" mode.
// Clears the inputs and the hidden student id, resets the button
// text to "Add Student", and hides the Cancel button.
function resetForm() {
    document.getElementById("student-form").reset();
    document.getElementById("student-id").value = "";
    document.getElementById("save-btn").textContent = "Add Student";
    document.getElementById("cancel-btn").hidden = true;
}

async function addStudent(student) {
    let result;

    try {
        result = await apiRequest("create.php", "POST", student);
    } catch (error) {
        console.error(error);
        alert("Error: " + error.message);
        return;
    }

    if (!result.success) {
        alert(result.message || "Could not add the student.");
        return;
    }

    resetForm();

    // Member 3's function (may not exist until read.js is merged)
    if (typeof renderTable === "function") {
        renderTable();
    }
}

document.getElementById("student-form").addEventListener("submit", async (event) => {
    event.preventDefault(); // stop the page from reloading

    const id = document.getElementById("student-id").value;
    const name = document.getElementById("name").value.trim();
    const course = document.getElementById("course").value.trim();
    const year = Number(document.getElementById("year").value);

    // Client-side validation (the server validates again)
    if (name === "" || course === "") {
        alert("Name and course are required.");
        return;
    }
    if (!Number.isInteger(year) || year < 1 || year > 5) {
        alert("Year level must be a whole number from 1 to 5.");
        return;
    }

    const data = { name: name, course: course, year_level: year };

    if (id) {
        await updateStudent(id, data); // edit mode: Member 4's function
    } else {
        await addStudent(data);
    }
});