window.onload = function () {
    let boton = document.getElementById("btnCargar");

    boton.onclick = function () {
        sacardatos("proceso.php", "contenedor");
    };
};

function sacardatos(datos, idDiv) {
    let lugar = document.getElementById(idDiv);
    let objeto = new XMLHttpRequest();

    lugar.innerHTML = '<img src="cargando.gif" alt="Cargando...">';

    objeto.open("GET", datos);
    objeto.onreadystatechange = function () {
        if (objeto.readyState === 4) {
            if (objeto.status === 200) {
                lugar.innerHTML = objeto.responseText;
            } else {
                lugar.textContent = "Error al cargar los datos: " + objeto.status;
            }
        }
    };
    objeto.send(null);
}
