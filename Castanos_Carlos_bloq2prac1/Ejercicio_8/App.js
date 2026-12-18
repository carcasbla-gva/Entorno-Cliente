let objeto;

window.onload = function () {
    objeto = new XMLHttpRequest();
    let boton = document.getElementById("btnMostrar");

    boton.onclick = function () {
        sacardatos("datos.json", "contenedor");
    };
};

function sacardatos(datos, idDiv) {
    if (objeto) {
        let lugar = document.getElementById(idDiv);

        objecto.open("GET", datos);

        objecto.onreadystatechange = function () {
            if (objecto.readyState == 4 && objecto.status == 200) {
                mostrarDatosJSON(objecto, lugar);
            }
        };
        objecto.send(null);
    }
}

function mostrarDatosJSON(xhr, respuestaLugar) {
    let info = JSON.parse(xhr.responseText);
    respuestaLugar.innerHTML = 
        "<p><strong>Nombre:</strong> " + info.nombre + "</p>" +
        "<p><strong>Curso:</strong> " + info.curso + "</p>" +
        "<p><strong>Asignatura:</strong> " + info.asignatura + "</p>" +
        "<p><strong>Tema:</strong> " + info.tema + "</p>";
}