function eventoClick() {
    alert("Evento CLICK activado");
}

function eventoDobleClick() {
    alert("Evento DOBLE CLICK activado");
}

function eventoMouseOver(elemento) {
    elemento.style.backgroundColor = "#ff74b3";
}

function eventoMouseOut(elemento) {
    elemento.style.backgroundColor = "#f9cbd5";
}

function eventoKeyDown() {
    console.log("Tecla presionada");
}

function eventoKeyUp() {
    console.log("Tecla soltada");
}

function eventoFocus() {
    alert("Evento FOCUS activado");
}

function eventoChange() {
    alert("Evento CHANGE activado");
}
