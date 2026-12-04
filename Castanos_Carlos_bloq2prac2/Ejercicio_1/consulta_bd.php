<?php
$servidor = getenv("DB_HOST") ?: "db";
$usuario = getenv("DB_USER") ?: "lampuser";
$password = getenv("DB_PASSWORD") ?: "lamppass";
$bd = getenv("DB_NAME") ?: "lampdb";

$conexion = new mysqli($servidor, $usuario, $password, $bd);

if ($conexion->connect_error) {
    die("<p style='color:red;'>Error de conexión: " . $conexion->connect_error . "</p>");
}

$conexion->set_charset("utf8mb4");
$sql = "SELECT siglas, nombre, horas FROM modulos";
$resultado = $conexion->query($sql);

if ($resultado && $resultado->num_rows > 0) {
    echo "<ul>";
    while ($fila = $resultado->fetch_assoc()) {
        echo "<li><strong>" . htmlspecialchars($fila["siglas"]) . ":</strong> " 
            . htmlspecialchars($fila["nombre"]) . " (" . $fila["horas"] . " horas)</li>";
    }
    echo "</ul>";
} else {
    echo "<p>No se encontraron registros en la base de datos.</p>";
}

$conexion->close();
?>