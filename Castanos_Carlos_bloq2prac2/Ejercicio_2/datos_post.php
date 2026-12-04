<?php
if ($_SERVER["REQUEST_METHOD"] === "POST") {
    date_default_timezone_set("Europe/Madrid");
    echo "<p><strong>Respuesta recibida mediante POST:</strong> Petición procesada a las " . date("H:i:s") . "</p>";
} else {
    echo "<p style='color:red;'>Error: Este fichero solo admite peticiones POST.</p>";
}
?>