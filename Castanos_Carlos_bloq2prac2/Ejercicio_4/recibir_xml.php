<?php
$xmlRecibido = file_get_contents("php://input");

if ($xmlRecibido) {
    $xml = simplexml_load_string($xmlRecibido);

    if ($xml !== false) {
        $alumno = htmlspecialchars($xml->alumno);
        $asignatura = htmlspecialchars($xml->asignatura);
        $nota = htmlspecialchars($xml->nota);

        echo "<p><strong>XML procesado correctamente en PHP:</strong></p>";
        echo "<ul>";
        echo "<li><strong>Alumno:</strong> " . $alumno . "</li>";
        echo "<li><strong>Asignatura:</strong> " . $asignatura . "</li>";
        echo "<li><strong>Nota esperada:</strong> " . $nota . "</li>";
        echo "</ul>";
    } else {
        echo "<p style='color:red;'>Error al parsear el XML recibido.</p>";
    }
}
?>