<?php
// Member 5: Delete feature
require_once '../config/db.php';

// Only allow DELETE method
if ($_SERVER['REQUEST_METHOD'] !== 'DELETE') {
    respond(['success' => false, 'message' => 'Method not allowed'], 405);
}

$data = getJsonInput();
$id = isset($data['id']) ? (int)$data['id'] : 0;

if ($id <= 0) {
    respond(['success' => false, 'message' => 'Invalid student ID'], 400);
}

try {
    $stmt = $pdo->prepare('DELETE FROM students WHERE id = ?');
    $stmt->execute([$id]);

    if ($stmt->rowCount() === 0) {
        respond(['success' => false, 'message' => 'Student not found'], 404);
    }

    respond(['success' => true]);

} catch (PDOException $e) {
    respond(['success' => false, 'message' => 'Database error'], 500);
}