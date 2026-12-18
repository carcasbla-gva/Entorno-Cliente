let objeto;

window.onload = function () {
    objeto = new XMLHttpRequest();

    let enlaceInicio = document.getElementById("enlaceInicio");
    let enlaceBienvenida = document.getElementById("enlaceBienvenida");

    enlaceInicio.onclick = function (event) {
        event.preventDefault(); // Evitamos que el navegador recargue la página
        sacardatos("inicio.html", "contenedor");
    };

    enlaceBienvenida.onclick = function (event) {
        event.preventDefault();
        sacardatos("bienvenida.html", "contenedor");
    };
};

function sacardatos(datos, idDiv) {
    if (objeto) {
        let lugar = document.getElementById(idDiv);

        objeto.open("GET", datos);

        objeto.onreadystatechange = function () {
            if (objeto.readyState == 4 && objeto.status == 200) {
                lugar.innerHTML = objeto.responseText;
            }
        };

        objeto.send(null);
    }
}