<?php
include 'koneksi.php';

$name = isset($_POST['name']) ? trim($_POST['name']) : 'Anonim';
$score = isset($_POST['score']) ? intval($_POST['score']) : 0;

$stmt = $conn->prepare("INSERT INTO leaderboard (name, score) VALUES (?, ?)");
if ($stmt) {
  $stmt->bind_param("si", $name, $score);
  if ($stmt->execute()) {
    echo "Skor berhasil disimpan!";
  } else {
    echo "Gagal simpan skor: " . $stmt->error;
  }
  $stmt->close();
} else {
  echo "Gagal menyiapkan query: " . $conn->error;
}
$conn->close();
?>
