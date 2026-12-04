<?php
// Member 2: Create feature
require_once '../config/db.php';

// 1. Only POST is allowed
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    respond(['success' => false, 'message' => 'Method not allowed'], 405);
}

// 2. Read and clean the JSON body
$input = getJsonInput();
$name = trim($input['name'] ?? '');
$course = trim($input['course'] ?? '');
$yearLevel = filter_var($input['year_level'] ?? null, FILTER_VALIDATE_INT);

// 3. Validate on the server (never trust the browser)
if ($name === '' || $course === '') {
    respond(['success' => false, 'message' => 'Name and course are required'], 400);
}
if (strlen($name) > 100 || strlen($course) > 50) {
    respond(['success' => false, 'message' => 'Name or course is too long'], 400);
}
if ($yearLevel === false || $yearLevel < 1 || $yearLevel > 5) {
    respond(['success' => false, 'message' => 'Year level must be 1 to 5'], 400);
}

// 4. INSERT with a prepared statement (values are bound, never joined into the SQL)
try {
    $stmt = $pdo->prepare(
        'INSERT INTO students (name, course, year_level) VALUES (?, ?, ?)'
    );
    $stmt->execute([$name, $course, $yearLevel]);
    respond(['success' => true, 'id' => (int) $pdo->lastInsertId()], 201);
} catch (PDOException $e) {
    respond(['success' => false, 'message' => 'Database error'], 500);
}