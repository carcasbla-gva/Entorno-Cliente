var objeto;

window.onload = function () {
    objeto = new XMLHttpRequest();
    var boton = document.getElementById("btnEnviarPost");

    boton.onclick = function () {
        var nombre = document.getElementById("txtNombre").value;
        var ciclo = document.getElementById("txtCiclo").value;

        var parametros = "nombre=" + encodeURIComponent(nombre) + "&ciclo=" + encodeURIComponent(ciclo);
        sacardatos("procesar_post.php", "contenedor", parametros);
    };
};

function sacardatos(datos, idDiv, parametros) {
    if (objeto) {
        var lugar = document.getElementById(idDiv);

        objeto.open("POST", datos);
        objeto.setRequestHeader("Content-Type", "application/x-www-form-urlencoded");

        objeto.onreadystatechange = function () {
            if (objeto.readyState == 4 && objeto.status == 200) {
                lugar.innerHTML = objeto.responseText;
            }
        };

        objeto.send(parametros);
    }
}