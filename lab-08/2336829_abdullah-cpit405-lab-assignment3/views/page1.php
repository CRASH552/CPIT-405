<?php
// Student ID: 2336829 | Name: Abdullah Hedaya
require_once __DIR__ . "/../models/model1.php";
$model = new ItemModel();
$items = $model->getAllItems();
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>CPIT-405 MVC Page 1</title>
    <link rel="stylesheet" href="../css/style1.css">
</head>
<body>
    <h1>Items List</h1>
    <form action="../controllers/controller1.php" method="post">
        <input type="text" name="name" placeholder="Item name" required>
        <input type="text" name="description" placeholder="Description">
        <button type="submit">Add Item</button>
    </form>

    <ul>
        <?php foreach ($items as $item): ?>
            <li><strong><?= htmlspecialchars($item["name"]) ?>:</strong> <?= htmlspecialchars($item["description"]) ?></li>
        <?php endforeach; ?>
    </ul>
    <script src="../js/script1.js"></script>
</body>
</html>
