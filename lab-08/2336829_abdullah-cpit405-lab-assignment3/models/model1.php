<?php
// Student ID: 2336829 | Name: Abdullah Hedaya
class ItemModel
{
    private mysqli $conn;

    public function __construct(string $host = "localhost", string $user = "root", string $pass = "", string $db = "cpit405_lab10")
    {
        $this->conn = new mysqli($host, $user, $pass, $db);
        if ($this->conn->connect_error) {
            die("Database connection failed: " . $this->conn->connect_error);
        }
    }

    public function getAllItems(): array
    {
        $items = [];
        $result = $this->conn->query("SELECT id, name, description FROM items");
        if ($result) {
            while ($row = $result->fetch_assoc()) {
                $items[] = $row;
            }
        }
        return $items;
    }

    public function addItem(string $name, string $description): bool
    {
        $stmt = $this->conn->prepare("INSERT INTO items (name, description) VALUES (?, ?)");
        $stmt->bind_param("ss", $name, $description);
        return $stmt->execute();
    }
}
?>
