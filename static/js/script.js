/*══════════════════════════════════════════════════════════════
    ° Ink & Silence
Archivo : script.js
Autor   : Nelav
Versión : 1.0
Sesión  : #001
══════════════════════════════════════════════════════════════*/

// ! Variables globales
//--------------------------------------------------------

const scenes = document.querySelectorAll(".scene");
const clickableElements = document.querySelectorAll(".scene-clickable");
const restartButton = document.getElementById("restartButton");
let currentScene = 0;

// ! Mostrar escena
//--------------------------------------------------------

function showScene(index){
    scenes[currentScene].classList.remove("active");
    currentScene = index;
    scenes[currentScene].classList.add("active");
}

// ! Navegación
//--------------------------------------------------------

function showNextScene(){
    const nextScene = (currentScene + 1) % scenes.length;
    showScene(nextScene);
}

// ! Eventos
//--------------------------------------------------------

clickableElements.forEach(element => {
    element.addEventListener("click", showNextScene);
});

// ! Botón de reinicio
//--------------------------------------------------------

if(restartButton){
    restartButton.addEventListener("click", () => {
        showScene(0);
    });
}

// ! Inicialización
//--------------------------------------------------------

document.addEventListener("DOMContentLoaded", () => {
    console.log("💕 Ink & Silence iniciado correctamente.");
});