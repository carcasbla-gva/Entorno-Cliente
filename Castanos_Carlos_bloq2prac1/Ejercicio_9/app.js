let objeto;

window.onload = function () {
    objeto = new XMLHttpRequest();
    let boton = document.getElementById("btnCargar");

    boton.onclick = function () {
        sacardatos("proceso.php", "contenedor");
    };
};

function sacardatos(datos, idDiv) {
    if (objeto) {
        let lugar = document.getElementById(idDiv);

        objeto.open("GET", datos);

        objeto.onreadystatechange = function () {
            if (objeto.readyState == 4) {
                if (objeto.status == 200) {
                    lugar.innerHTML = objeto.responseText;
                } else {
                    lugar.innerHTML = "Error al cargar los datos: " + objeto.status;
                }
            } else if (objeto.readyState < 4) {
                lugar.innerHTML = '<img src="cargando.gif" alt="Cargando...">';
            }
        };

        objeto.send(null);
    }
}
