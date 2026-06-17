const alumnosOriginal = [
"Nicolas",
"Jhan Franco",
"Andy",
"Juan",
"Leo",
"Geral",
"Angeli",
"Gia",
"Ariana",
"Jhoaziño",
"Ivon",
"Jesus",
"Gustavo",
"Anthony",
"Joshua",
"Mayra",
"Cielo"
];

/* ========================= */
/* DATOS GUARDADOS */
/* ========================= */

let alumnos =
JSON.parse(localStorage.getItem("alumnos"))
|| [...alumnosOriginal];

let historial =
JSON.parse(localStorage.getItem("historial"))
|| [];

let totalSorteos =
parseInt(localStorage.getItem("totalSorteos"))
|| 0;

let asignaciones =
JSON.parse(localStorage.getItem("asignaciones"))
|| {
barrer:"---",
trapear:"---",
carpetas:"---"
};

/* ========================= */
/* PANTALLAS */
/* ========================= */

const login =
document.getElementById("login");

const bienvenida =
document.getElementById("bienvenida");

const registro =
document.getElementById("registro");

const app =
document.getElementById("app");

/* ========================= */
/* PARTÍCULAS */
/* ========================= */

for(let i=0;i<40;i++){

const p =
document.createElement("div");

p.className = "particula";

p.style.left =
Math.random()*100+"%";

p.style.animationDuration =
(5 + Math.random()*8)+"s";

p.style.opacity =
Math.random();

document
.getElementById("particles")
.appendChild(p);

}

/* ========================= */
/* FECHA */
/* ========================= */

const fechaHoy =
new Date().toLocaleDateString(
"es-PE"
);

document
.getElementById("fechaActual")
.value = fechaHoy;

/* ========================= */
/* LOGIN */
/* ========================= */

let usuarioActual = "";
let institucionActual = "";

document
.getElementById("loginBtn")
.addEventListener("click",()=>{

const usuario =
document
.getElementById("usuario")
.value.trim();

const institucion =
document
.getElementById("institucion")
.value;

const password =
document
.getElementById("password")
.value;

const error =
document
.getElementById("loginError");

error.textContent="";

if(usuario !== "Pahola Ortiz"){

error.textContent =
"Usuario no autorizado.";

return;

}

if(!institucion){

error.textContent =
"Seleccione una institución.";

return;

}

if(
institucion ===
"Juan Pablo Vizcardo y Guzmán"
){

if(password !== "12345"){

error.textContent =
"Contraseña incorrecta.";

return;

}

}

usuarioActual = usuario;
institucionActual = institucion;

login.classList.add("hidden");
bienvenida.classList.remove("hidden");

document
.getElementById("datosUsuario")
.innerHTML = `👩 ${usuarioActual}<br>
🏫 ${institucionActual}`;

});

/* ========================= */
/* BIENVENIDA */
/* ========================= */

document
.getElementById("btnIrRegistro")
.addEventListener("click",()=>{

bienvenida.classList.add("hidden");

registro.classList.remove("hidden");

});

document
.getElementById("cerrarSesion")
.addEventListener("click",()=>{

location.reload();

});

/* ========================= */
/* REGISTRO */
/* ========================= */

document
.getElementById("guardarRegistro")
.addEventListener("click",()=>{

const seccion =
document
.getElementById("seccion")
.value.trim();

const curso =
document
.getElementById("curso")
.value.trim();

const docente =
document
.getElementById("docente")
.value.trim();

if(!seccion){

alert("Ingrese una sección");
return;

}

if(!curso){

alert("Ingrese un curso");
return;

}

if(!docente){

alert("Ingrese un docente");
return;

}

localStorage.setItem(
"registroJornada",
JSON.stringify({
fecha:fechaHoy,
seccion,
curso,
docente
})
);

registro.classList.add("hidden");

app.classList.remove("hidden");

mostrarDatosGenerales();

actualizarVista();

});

/* ========================= */
/* MOSTRAR DATOS */
/* ========================= */

function mostrarDatosGenerales(){

const datos =
JSON.parse(
localStorage.getItem(
"registroJornada"
)
);

if(!datos) return;

document
.getElementById("infoUsuario")
.textContent =
`Usuario: ${usuarioActual}`;

document
.getElementById("infoInstitucion")
.textContent =
`Institución: ${institucionActual}`;

document
.getElementById("infoFecha")
.textContent =
`Fecha: ${datos.fecha}`;

document
.getElementById("infoCurso")
.textContent =
`Curso: ${datos.curso}`;

document
.getElementById("infoSeccion")
.textContent =
`Sección: ${datos.seccion}`;

}

/* ========================= */
/* MASCOTA */
/* ========================= */

const mensajes = [

"¡Hoy tendremos un salón impecable!",

"¡Buena suerte en el sorteo!",

"¡La limpieza es tarea de todos!",

"¡Estoy listo para girar la ruleta!",

"¡Quién será el elegido!"

];

const mensajeBienvenida =
document.getElementById(
"mensajeBienvenida"
);

setInterval(()=>{

mensajeBienvenida.textContent =

mensajes[
Math.floor(
Math.random()*mensajes.length
)
];

},5000);

/* ========================= */
/* GUARDAR */
/* ========================= */

function guardar(){

localStorage.setItem(
"alumnos",
JSON.stringify(alumnos)
);

localStorage.setItem(
"historial",
JSON.stringify(historial)
);

localStorage.setItem(
"totalSorteos",
totalSorteos
);

localStorage.setItem(
"asignaciones",
JSON.stringify(asignaciones)
);

}

/* ========================= */
/* ACTUALIZAR VISTA */
/* ========================= */

function actualizarVista(){

document
.getElementById("restantes")
.textContent =
alumnos.length;

document
.getElementById("totalSorteos")
.textContent =
totalSorteos;

document
.getElementById("barrerNombre")
.textContent =
asignaciones.barrer;

document
.getElementById("trapearNombre")
.textContent =
asignaciones.trapear;

document
.getElementById("carpetasNombre")
.textContent =
asignaciones.carpetas;

const ul =
document.getElementById(
"historialLista"
);

ul.innerHTML="";

historial.forEach(item=>{

const li =
document.createElement("li");

li.textContent = item;

ul.appendChild(li);

});

document
.getElementById("statsBox")
.innerHTML = `<b>Total sorteos:</b> ${totalSorteos}<br> <b>Alumnos disponibles:</b> ${alumnos.length}<br> <b>Asignaciones:</b> ${historial.length}`;

guardar();

}
/* ========================= */
/* RULETA */
/* ========================= */

const canvas =
document.getElementById(
"wheelCanvas"
);

const ctx =
canvas.getContext("2d");

let angle = 0;

function drawWheel(){

ctx.clearRect(
0,
0,
canvas.width,
canvas.height
);

const total =
alumnos.length;

if(total===0){

ctx.beginPath();

ctx.arc(
300,
300,
250,
0,
Math.PI*2
);

ctx.fillStyle="#dddddd";

ctx.fill();

ctx.fillStyle="#000";

ctx.font="bold 30px Poppins";

ctx.fillText(
"FINALIZADO",
185,
310
);

return;

}

const arc =
(2*Math.PI)/total;

for(let i=0;i<total;i++){

ctx.beginPath();

ctx.moveTo(
300,
300
);

ctx.arc(
300,
300,
250,
i*arc+angle,
(i+1)*arc+angle
);

ctx.closePath();

ctx.fillStyle =
`hsl(${i*360/total},80%,60%)`;

ctx.fill();

ctx.save();

ctx.translate(
300,
300
);

ctx.rotate(
i*arc+
arc/2+
angle
);

ctx.fillStyle =
"white";

ctx.font =
"bold 18px Poppins";

ctx.textAlign =
"right";

ctx.fillText(
alumnos[i],
220,
5
);

ctx.restore();

}

}

drawWheel();

/* ========================= */
/* SONIDOS */
/* ========================= */

function reproducirSpin(){

const audio =
document.getElementById(
"spinSound"
);

if(audio){

audio.currentTime = 0;

audio.play()
.catch(()=>{});

}

}

function reproducirWin(){

const audio =
document.getElementById(
"winSound"
);

if(audio){

audio.currentTime = 0;

audio.play()
.catch(()=>{});

}

}

/* ========================= */
/* CONFETI */
/* ========================= */

function lanzarConfeti(){

confetti({

particleCount:250,

spread:180,

origin:{
y:.6
}

});

}

/* ========================= */
/* SORTEO */
/* ========================= */

let girando = false;

function sortear(cargo){

if(girando) return;

if(alumnos.length===0){

alert(
"Todos los alumnos fueron sorteados."
);

return;

}

girando = true;

reproducirSpin();

const vueltas =
10 + Math.random()*8;

const destino =
Math.random()*Math.PI*2;

const inicioAngulo =
angle;

const finalAngulo =
angle +
(vueltas*Math.PI*2) +
destino;

const duracion =
5000;

const inicioTiempo =
performance.now();

function animar(tiempo){

const progreso =
Math.min(
(tiempo-inicioTiempo)
/ duracion,
1
);

const ease =
1 -
Math.pow(
1-progreso,
3
);

angle =
inicioAngulo +
(
finalAngulo -
inicioAngulo
) * ease;

drawWheel();

if(progreso<1){

requestAnimationFrame(
animar
);

}else{

const indice =
Math.floor(
Math.random() *
alumnos.length
);

const ganador =
alumnos[indice];

alumnos.splice(
indice,
1
);

document
.getElementById(
"winnerDisplay"
)
.textContent =
`🎉 ${ganador}`;

if(cargo==="barrer"){

asignaciones.barrer =
ganador;

}

if(cargo==="trapear"){

asignaciones.trapear =
ganador;

}

if(cargo==="carpetas"){

asignaciones.carpetas =
ganador;

}

historial.push(
`${ganador} ➜ ${cargo}`
);

totalSorteos++;

lanzarConfeti();

reproducirWin();

actualizarVista();

drawWheel();

girando = false;

}

}

requestAnimationFrame(
animar
);

}

/* ========================= */
/* BOTONES */
/* ========================= */

document
.querySelector(".barrer")
.addEventListener(
"click",
()=>{

sortear(
"barrer"
);

}
);

document
.querySelector(".trapear")
.addEventListener(
"click",
()=>{

sortear(
"trapear"
);

}
);

document
.querySelector(".carpetas")
.addEventListener(
"click",
()=>{

sortear(
"carpetas"
);

}
);

/* ========================= */
/* EXPORTAR */
/* ========================= */

document
.getElementById(
"exportBtn"
)
.addEventListener(
"click",
()=>{

const datos =
JSON.parse(
localStorage.getItem(
"registroJornada"
)
);

let contenido =

"REPORTE DE LIMPIEZA\n\n";

contenido +=
`Usuario: ${usuarioActual}\n`;

contenido +=
`Institución: ${institucionActual}\n`;

if(datos){

contenido +=
`Fecha: ${datos.fecha}\n`;

contenido +=
`Curso: ${datos.curso}\n`;

contenido +=
`Sección: ${datos.seccion}\n`;

contenido +=
`Docente: ${datos.docente}\n\n`;

}

contenido +=
"RESULTADOS\n\n";

contenido +=
`Barrer: ${asignaciones.barrer}\n`;

contenido +=
`Trapear: ${asignaciones.trapear}\n`;

contenido +=
`Carpetas: ${asignaciones.carpetas}\n\n`;

contenido +=
"HISTORIAL\n";

historial.forEach(h=>{

contenido +=
h + "\n";

});

const blob =
new Blob(
[contenido],
{
type:"text/plain"
}
);

const url =
URL.createObjectURL(
blob
);

const a =
document.createElement(
"a"
);

a.href = url;

a.download =
"reporte_limpieza.txt";

a.click();

URL.revokeObjectURL(
url
);

}
);

/* ========================= */
/* MODO OSCURO */
/* ========================= */

document
.getElementById(
"themeBtn"
)
.addEventListener(
"click",
()=>{

document.body
.classList.toggle(
"dark"
);

}
);

/* ========================= */
/* REINICIAR */
/* ========================= */

document
.getElementById(
"resetBtn"
)
.addEventListener(
"click",
()=>{

const confirmar =
confirm(
"¿Desea reiniciar completamente la aplicación?"
);

if(!confirmar)
return;

alumnos =
[...alumnosOriginal];

historial = [];

totalSorteos = 0;

asignaciones = {

barrer:"---",

trapear:"---",

carpetas:"---"

};

localStorage.clear();

location.reload();

}
);

/* ========================= */
/* CARGA INICIAL */
/* ========================= */

actualizarVista();

drawWheel();
