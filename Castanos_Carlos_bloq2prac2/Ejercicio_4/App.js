let objeto;

window.onload = function () {
    objeto = new XMLHttpRequest();
    let boton = document.getElementById("btnEnviarXML");

    boton.onclick = function () {
        let alumno = document.getElementById("txtAlumno").value;
        let asignatura = document.getElementById("txtAsignatura").value;
        let nota = document.getElementById("txtNota").value;

        let cadenaXML = '<?xml version="1.0" encoding="UTF-8"?>' +
                        '<registro>' +
                            '<alumno>' + alumno + '</alumno>' +
                            '<asignatura>' + asignatura + '</asignatura>' +
                            '<nota>' + nota + '</nota>' +
                        '</registro>';

        sacardatos("recibir_xml.php", "contenedor", cadenaXML);
    };
};

function sacardatos(datos, idDiv, xmlEnviar) {
    if (objeto) {
        let lugar = document.getElementById(idDiv);

        objeto.open("POST", datos);
        objeto.setRequestHeader("Content-Type", "text/xml; charset=utf-8");

        objeto.onreadystatechange = function () {
            if (objeto.readyState == 4 && objeto.status == 200) {
                lugar.innerHTML = objeto.responseText;
            }
        };

        objeto.send(xmlEnviar);
    }
}