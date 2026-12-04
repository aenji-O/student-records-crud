<?php
// Member 4: Update feature
require_once '../config/db.php';

// POST is used because some Apache setups block PUT requests.
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    respond(['success' => false, 'message' => 'Method not allowed'], 405);
}

$data = getJsonInput();

$id         = isset($data['id']) ? (int)$data['id'] : 0;
$name       = isset($data['name']) ? trim($data['name']) : '';
$course     = isset($data['course']) ? trim($data['course']) : '';
$year_level = isset($data['year_level']) ? (int)$data['year_level'] : 0;

// Validation
if ($id <= 0 || $name === '' || $course === '' || $year_level < 1 || $year_level > 5) {
    respond([
        'success' => false,
        'message' => 'Invalid input. Name and course are required. Year level must be between 1 and 5.'
    ], 400);
}

try {
    // Check if the student exists
    $check = $pdo->prepare('SELECT id FROM students WHERE id = ?');
    $check->execute([$id]);

    if (!$check->fetch()) {
        respond(['success' => false, 'message' => 'Student not found'], 404);
    }

    // Update the student
    $stmt = $pdo->prepare(
        'UPDATE students SET name = ?, course = ?, year_level = ? WHERE id = ?'
    );
    $stmt->execute([$name, $course, $year_level, $id]);

    respond(['success' => true]);

} catch (PDOException $e) {
    respond(['success' => false, 'message' => 'Database error'], 500);
}