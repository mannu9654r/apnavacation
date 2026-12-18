<?php

$host = "localhost";
$dbname = "myasiand_madv_enquiries";
$username = "myasiand_madv_enquiries";
$password = "ECAMKCCQ44vMGTbr7ygk";

try {

    $pdo = new PDO(
        "mysql:host=$host;dbname=$dbname;charset=utf8mb4",
        $username,
        $password,
        [
            PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC
        ]
    );

} catch (PDOException $e) {

    die("Database connection failed.");

}

?>