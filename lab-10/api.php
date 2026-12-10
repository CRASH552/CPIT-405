<?php
// Student ID: 2336829
// Student Name: Abdullah Hedaya
// CPIT-405 Lab 10: Ajax (JSON + PHP)

header("Content-Type: application/json; charset=UTF-8");

$students = [
    ["Name" => "Mohammad", "Total" => 4],
    ["Name" => "Fahad", "Total" => 3.5]
];

echo json_encode($students);
?>
