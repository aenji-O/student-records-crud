<?php 
// Shared database connection.
$host = getenv('DB_HOST') ?: 'localhost';
$port = getenv('DB_PORT') ?: '3306';
$dbname = getenv('DB_NAME') ?: 'student_records';
$user = getenv('DB_USER') ?: 'root';
$pass = getenv('DB_PASSWORD') ?: '';
header('Content-Type: application/json'); 
try { 
 $pdo = new PDO("mysql:host=$host;port=$port;dbname=$dbname;charset=utf8mb4", $user, $pass, [  PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
 PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC, 
 ]); 
} catch (PDOException $e) { 
 http_response_code(500); 
 echo json_encode(['success' => false, 'message' => 'Database connection failed']);
 exit; 
} 
// Send a JSON response and stop. 
function respond($data, $status = 200) { 
 http_response_code($status); 
 echo json_encode($data);
 exit; 
} 
// Read the JSON body sent by fetch(). 
function getJsonInput() { 
 return json_decode(file_get_contents('php://input'), true) ?? []; } 
