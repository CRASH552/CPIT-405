<?php
// Student ID: 2336829
// Student Name: Abdullah Hedaya
// CPIT-405 Lab 8: PHP and MariaDB

// 1. Power function (iterative and recursive)
function powerIterative(float $base, int $exponent): float
{
    if ($exponent === 0) {
        return 1;
    }
    $result = 1.0;
    $absExp = abs($exponent);
    for ($i = 0; $i < $absExp; $i++) {
        $result *= $base;
    }
    return $exponent < 0 ? 1 / $result : $result;
}

function powerRecursive(float $base, int $exponent): float
{
    if ($exponent === 0) {
        return 1;
    }
    if ($exponent < 0) {
        return 1 / powerRecursive($base, -$exponent);
    }
    return $base * powerRecursive($base, $exponent - 1);
}

echo "<h2>1. Power Function</h2>";
echo "Iterative 2^5 = " . powerIterative(2, 5) . "<br>";
echo "Recursive 3^4 = " . powerRecursive(3, 4) . "<br>";

// 2. UML Class Diagram Translation: Person & Professor
class Person
{
    private string $name;

    public function __construct(string $name)
    {
        $this->name = $name;
    }

    public function speak(): void
    {
        echo $this->name . " is speaking.<br>";
    }

    public function getName(): string
    {
        return $this->name;
    }
}

class Professor extends Person
{
    private float $salary;

    public function __construct(string $name, float $salary)
    {
        parent::__construct($name);
        $this->salary = $salary;
    }

    public function Teach(): void
    {
        echo "Professor " . $this->getName() . " is teaching (Salary: " . $this->salary . ").<br>";
    }
}

echo "<h2>2. OOP Demo (Person & Professor)</h2>";
$person = new Person("Ali");
$person->speak();

$prof = new Professor("Dr. Ahmad", 15000.0);
$prof->speak();
$prof->Teach();

// 3. MariaDB Connection & SHOW DATABASES;
echo "<h2>3. MariaDB Databases</h2>";
$host = "localhost";
$username = "root";
$password = "";

$conn = @new mysqli($host, $username, $password);
if ($conn->connect_error) {
    echo "Connection failed: " . htmlspecialchars($conn->connect_error) . "<br>";
} else {
    $result = $conn->query("SHOW DATABASES;");
    if ($result) {
        echo "<ul>";
        while ($row = $result->fetch_assoc()) {
            echo "<li>" . htmlspecialchars($row["Database"]) . "</li>";
        }
        echo "</ul>";
    }
    $conn->close();
}
?>
