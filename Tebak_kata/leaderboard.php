<?php
include 'koneksi.php';

// pastikan kolom created_at ada di tabel (lihat SQL di bawah)
$sql = "SELECT name, score, created_at FROM leaderboard ORDER BY score DESC, created_at ASC LIMIT 50";
$result = $conn->query($sql);
?>
<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="utf-8"/>
  <meta name="viewport" content="width=device-width,initial-scale=1"/>
  <title>Leaderboard Tebak Kata</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <div class="container">
    <h2>Leaderboard Tebak Kata</h2>
    <table border="1" cellpadding="10" cellspacing="0" style="margin:18px auto; border-collapse:collapse;">
      <tr style="font-weight:700;">
        <th>Nama</th><th>Skor</th><th>Tanggal</th>
      </tr>
      <?php
      if ($result && $result->num_rows > 0) {
        while($row = $result->fetch_assoc()) {
          echo "<tr>";
          echo "<td>" . htmlspecialchars($row['name']) . "</td>";
          echo "<td>" . intval($row['score']) . "</td>";
          echo "<td>" . htmlspecialchars($row['created_at']) . "</td>";
          echo "</tr>";
        }
      } else {
        echo "<tr><td colspan='3' style='padding:14px;text-align:center;'>Belum ada data.</td></tr>";
      }
      ?>
    </table>

    <a href="home-page.html" class="btn gray" style="display:block;width:60%;margin:16px auto;text-decoration:none;text-align:center;padding:14px;">Kembali</a>
  </div>
</body>
</html>
<?php $conn->close(); ?>
