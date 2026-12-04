// Member 5: Delete feature

async function deleteStudent(id) {
    if (!confirm('Delete this student?')) {
        return;
    }

    const result = await apiRequest('delete.php', 'DELETE', { id: Number(id) });

    if (result.success) {
        renderTable();
    } else {
        alert(result.message || 'Delete failed');
    }
}