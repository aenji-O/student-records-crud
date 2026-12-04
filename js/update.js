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
    try {
        const result = await apiRequest('update.php', 'POST', {
            id: Number(id),
            name: data.name,
            course: data.course,
            year_level: Number(data.year_level)
        });

        if (result && result.success) {
            resetForm();
            await renderTable();
            return true;
        }

        alert((result && result.message) || 'Update failed');
        return false;
    } catch (error) {
        console.error('Error updating student:', error);
        alert('Could not connect to the server while updating the student.');
        return false;
    }
}

// Cancel button
document.getElementById('cancel-btn').addEventListener('click', () => {
    resetForm();
});