let objeto;

window.onload = function () {
    objeto = new XMLHttpRequest();
    let boton = document.getElementById("btnPost");

    boton.onclick = function () {
        sacardatos("datos_post.php", "contenedor");
    };
};

function sacardatos(datos, idDiv) {
    if (objeto) {
        let lugar = document.getElementById(idDiv);

        objeto.open("POST", datos);

        objeto.onreadystatechange = function () {
            if (objeto.readyState == 4 && objeto.status == 200) {
                lugar.innerHTML = objeto.responseText;
            }
        };

        objeto.send(null);
    }
}