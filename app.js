//Acceso a los elementos HTML para poder ser modificados
const texto = document.getElementById("tamañoVentana");
const boton = document.getElementById("botonMostrar");

//Funcion para obtener tamaño de la ventana
function obtenerTamañoVentana(){
    const ancho = window.innerWidth;
    const alto = window.innerHeight;

    //Uso de backticks para concatenar elementos
    texto.textContent = `Ancho:${ancho}px | Alto: ${alto}px`;
}

//Callback al hacer click en el botón oara activar la función
boton.addEventListener("click", obtenerTamañoVentana);

//Callback cuando el usuario redimensiona la ventana, desde el navegador
window.addEventListener("resize", function () {
    obtenerTamañoVentana();
})

//Callback con temporizador 
setTimeout(function(){
    console.log("Han pasado 3 segundos desde que cargó la página");
}, 3000);