<?php
// Member 2: Create feature
require_once '../config/db.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    respond(['success' => false, 'message' => 'Method not allowed'], 405);
}

$input = getJsonInput();
$name = trim((string)($input['name'] ?? ''));
$course = trim((string)($input['course'] ?? ''));
$yearLevelRaw = $input['year_level'] ?? null;

if ($name === '' || $course === '') {
    respond(['success' => false, 'message' => 'Name and course are required.'], 400);
}

$nameLength = function_exists('mb_strlen') ? mb_strlen($name, 'UTF-8') : strlen($name);
$courseLength = function_exists('mb_strlen') ? mb_strlen($course, 'UTF-8') : strlen($course);

if ($nameLength > 100) {
    respond(['success' => false, 'message' => 'Name must not exceed 100 characters.'], 400);
}

if ($courseLength > 50) {
    respond(['success' => false, 'message' => 'Course must not exceed 50 characters.'], 400);
}

$yearLevel = filter_var($yearLevelRaw, FILTER_VALIDATE_INT);
if ($yearLevel === false || $yearLevel < 1 || $yearLevel > 5) {
    respond(['success' => false, 'message' => 'Year level must be an integer between 1 and 5.'], 400);
}

try {
    $stmt = $pdo->prepare('INSERT INTO students (name, course, year_level) VALUES (?, ?, ?)');
    $stmt->execute([$name, $course, $yearLevel]);

    respond([
        'success' => true,
        'id' => (int) $pdo->lastInsertId(),
    ], 201);
} catch (PDOException $e) {
    respond(['success' => false, 'message' => 'Database error while adding student.'], 500);
}