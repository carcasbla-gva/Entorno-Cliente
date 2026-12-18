let objeto;

window.onload = function () {
    objeto = new XMLHttpRequest();
    let boton = document.getElementById("btnMostrar");

    boton.onclick = function () {
        sacardatos("datos.xml", "contenedor");
    };
};

function sacardatos(datos, idDiv) {
    if (objeto) {
        let lugar = document.getElementById(idDiv);

        objeto.open("GET", datos);

        objeto.onreadystatechange = function () {
            if (objeto.readyState == 4 && objeto.status == 200) {
                mostrarDatosXML(objeto, lugar);
            }
        };

        objeto.send(null);
    }
}

function mostrarDatosXML(xhr, respuestaLugar) {
    let textoXML = xhr.responseText;
    let xml = new DOMParser().parseFromString(textoXML, "text/xml");
    let modulos = xml.getElementsByTagName("modulo");
    let html = "<ul>";

    for (let i = 0; i < modulos.length; i++) {
        let nombre = modulos[i].getElementsByTagName("nombre")[0].textContent;
        let curso = modulos[i].getElementsByTagName("curso")[0].textContent;
        html += "<li><strong>" + nombre + "</strong> (" + curso + ")</li>";
    }

    html += "</ul>";
    respuestaLugar.innerHTML = html;
}