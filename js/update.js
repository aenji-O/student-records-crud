// Member 4: Update feature

function startEdit(id) {
    const student = students.find(s => s.id == id);
    if (!student) return;

    // Fill the form
    document.getElementById('student-id').value = student.id;
    document.getElementById('name').value = student.name;
    document.getElementById('course').value = student.course;
    document.getElementById('year').value = student.year_level;

    // Change button text and show Cancel
    document.getElementById('save-btn').textContent = 'Update Student';
    document.getElementById('cancel-btn').hidden = false;
}

async function updateStudent(id, data) {
    const result = await apiRequest('update.php', 'PUT', {
        id: Number(id),
        name: data.name,
        course: data.course,
        year_level: Number(data.year_level)
    });

    if (result.success) {
        resetForm();
        renderTable();
    } else {
        alert(result.message || 'Update failed');
    }
}

// Cancel button
document.getElementById('cancel-btn').addEventListener('click', () => {
    resetForm();
});