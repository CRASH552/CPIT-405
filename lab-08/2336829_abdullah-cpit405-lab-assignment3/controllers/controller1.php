<?php
// Student ID: 2336829 | Name: Abdullah Hedaya
require_once __DIR__ . "/../models/model1.php";

if ($_SERVER["REQUEST_METHOD"] === "POST") {
    $name = trim($_POST["name"] ?? "");
    $description = trim($_POST["description"] ?? "");

    if ($name !== "") {
        $model = new ItemModel();
        $model->addItem($name, $description);
    }
}

header("Location: ../views/page1.php");
exit;
?>
