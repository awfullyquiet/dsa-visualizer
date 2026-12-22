<?php

header('Content-Type: text/plain');

try {
    require_once __DIR__ . '/dbconnection.php';

    echo "Database connection successful!\n";

    $pdo->query(
        "SELECT id, email, password, name, created_at
         FROM users LIMIT 0"
    );

    echo "Users table is working!";

} catch (PDOException $e) {
    echo "SQLSTATE: " . $e->getCode() . "\n";
    echo "Error code: " . ($e->errorInfo[1] ?? 'Unknown');
} catch (Throwable $e) {
    echo "PHP configuration error.";
    error_log($e->getMessage());
}