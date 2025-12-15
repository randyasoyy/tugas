<?php
$host = "localhost";
$user = "root";
$pass = "";        // isi jika MySQL-mu ada password
$db   = "tebak_kata_db";

$conn = new mysqli($host, $user, $pass, $db);
if ($conn->connect_error) {
  die("Koneksi gagal: " . $conn->connect_error);
}
?>
