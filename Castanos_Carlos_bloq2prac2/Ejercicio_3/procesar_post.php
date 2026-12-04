<?php
if (isset($_POST["nombre"]) && isset($_POST["ciclo"])) {
    $nombre = htmlspecialchars(trim($_POST["nombre"]));
    $ciclo = htmlspecialchars(trim($_POST["ciclo"]));

    if ($nombre !== "" && $ciclo !== "") {
        echo "<p>Alumno: <strong>" . $nombre . "</strong> | Ciclo: <strong>" . $ciclo . "</strong> (recibido por POST).</p>";
    } else {
        echo "<p style='color:red;'>Rellena ambos campos antes de enviar.</p>";
    }
}
?>