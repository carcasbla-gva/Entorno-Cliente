var objeto;

window.onload = function () {
    objeto = new XMLHttpRequest();
    var boton = document.getElementById("btnCargar");

    boton.onclick = function () {
        sacardatos("proceso.php", "contenedor");
    };
};

function sacardatos(datos, idDiv) {
    if (objeto) {
        var lugar = document.getElementById(idDiv);

        objeto.open("GET", datos);

        objeto.onreadystatechange = function () {
            if (objeto.readyState == 4) {
                if (objeto.status == 200) {
                    lugar.innerHTML = objeto.responseText;
                } else {
                    lugar.innerHTML = "Error al cargar los datos: " + objeto.status;
                }
            } else if (objeto.readyState >= 1) {
                lugar.innerHTML = "Cargando datos...";
            }
        };

        objeto.send(null);
    }
}