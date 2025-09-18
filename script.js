// === Ejercicio 1: Carbono-14 ===
function calcularCarbono() {
  const vidaMedia = 5730; 
  const p = 0.7745; 
  const errorP = 0.01; 
  const k = Math.log(2) / vidaMedia;

  const tCentral = Math.log(p) / (-k);
  const tMin = Math.log(p - errorP) / (-k);
  const tMax = Math.log(p + errorP) / (-k);

  document.getElementById("resultadoCarbono").innerHTML = `
    ⏳ Edad estimada: <span style="color:#64ffda">${tCentral.toFixed(0)} años</span><br>
    <span class="error">Con error: entre ${tMin.toFixed(0)} y ${tMax.toFixed(0)} años</span>
  `;
  
  // Llama a la nueva función de animación
  iniciarAnimacionCarbono();
}

function calcularCarbonoCustom() {
  const vidaMedia = parseFloat(document.getElementById("vidaMedia").value);
  const p = parseFloat(document.getElementById("fraccion").value);
  const errorP = parseFloat(document.getElementById("errorF").value);
  const k = Math.log(2) / vidaMedia;

  const tCentral = Math.log(p) / (-k);
  const tMin = Math.log(p - errorP) / (-k);
  const tMax = Math.log(p + errorP) / (-k);

  document.getElementById("resultadoCarbonoCustom").innerHTML = `
    ⏳ Edad calculada: <span style="color:#64ffda">${tCentral.toFixed(0)} años</span><br>
    <span class="error">Con error: entre ${tMin.toFixed(0)} y ${tMax.toFixed(0)} años</span>
  `;
  
  // Llama a la nueva función de animación
  iniciarAnimacionCarbono();
}

// Nueva función para la animación del Carbono-14
function iniciarAnimacionCarbono() {
    const animContainer = document.getElementById('animCarbono');
    animContainer.innerHTML = ''; // Limpia el contenedor
    const numParticulas = 30;
    const duracion = 5000; // 5 segundos
    
    for (let i = 0; i < numParticulas; i++) {
        const particula = document.createElement('span');
        particula.innerHTML = '⚛️'; // Emoji para el átomo
        particula.style.position = 'absolute';
        particula.style.fontSize = `${Math.random() * 1.5 + 1}rem`;
        particula.style.left = `${Math.random() * 100}%`;
        particula.style.top = `${Math.random() * 100}%`;
        
        // Animación de desvanecimiento y movimiento
        particula.animate([
            { transform: 'scale(1)', opacity: 1, filter: 'blur(0)' },
            { transform: 'scale(0.5) translateY(20px)', opacity: 0.1, filter: 'blur(3px)' }
        ], {
            duration: duracion,
            delay: Math.random() * 2000,
            iterations: Infinity,
            easing: 'ease-out'
        });
        
        animContainer.appendChild(particula);
    }
}


// === Ejercicio 2: Enfriamiento de Newton ===
function calcularEnfriamiento() {
  const T0 = 98.6, Ts = 69, T1 = 79.5, dT1 = 0.2, tiempo1 = 1, Tfinal = 78;

  const k = -Math.log((T1 - Ts) / (T0 - Ts)) / tiempo1;
  const tCentral = -Math.log((Tfinal - Ts) / (T0 - Ts)) / k;

  const kMin = -Math.log(((T1 - dT1) - Ts) / (T0 - Ts)) / tiempo1;
  const kMax = -Math.log(((T1 + dT1) - Ts) / (T0 - Ts)) / tiempo1;
  const tMin = -Math.log((Tfinal - Ts) / (T0 - Ts)) / kMax;
  const tMax = -Math.log((Tfinal - Ts) / (T0 - Ts)) / kMin;

  document.getElementById("resultadoEnfriamiento").innerHTML = `
    🕐 Tiempo estimado: <span style="color:#ffb86c">${tCentral.toFixed(2)} h</span><br>
    <span class="error">Con error: entre ${tMin.toFixed(2)} h y ${tMax.toFixed(2)} h</span>
  `;
  
  // Llama a la nueva función de animación
  iniciarAnimacionEnfriamiento();
}

function calcularEnfriamientoCustom() {
  const T0 = parseFloat(document.getElementById("T0").value);
  const Ts = parseFloat(document.getElementById("Ts").value);
  const T1 = parseFloat(document.getElementById("T1").value);
  const dT1 = parseFloat(document.getElementById("dT1").value);
  const Tfinal = parseFloat(document.getElementById("Tfinal").value);
  const tiempo1 = 1;

  const k = -Math.log((T1 - Ts) / (T0 - Ts)) / tiempo1;
  const tCentral = -Math.log((Tfinal - Ts) / (T0 - Ts)) / k;

  const kMin = -Math.log(((T1 - dT1) - Ts) / (T0 - Ts)) / tiempo1;
  const kMax = -Math.log(((T1 + dT1) - Ts) / (T0 - Ts)) / tiempo1;
  const tMin = -Math.log((Tfinal - Ts) / (T0 - Ts)) / kMax;
  const tMax = -Math.log((Tfinal - Ts) / (T0 - Ts)) / kMin;

  document.getElementById("resultadoEnfriamientoCustom").innerHTML = `
    🕐 Tiempo calculado: <span style="color:#ffb86c">${tCentral.toFixed(2)} h</span><br>
    <span class="error">Con error: entre ${tMin.toFixed(2)} h y ${tMax.toFixed(2)} h</span>
  `;
  
  // Llama a la nueva función de animación
  iniciarAnimacionEnfriamiento();
}

// Nueva función para la animación del Enfriamiento de Newton
function iniciarAnimacionEnfriamiento() {
    const animContainer = document.getElementById('animEnfriamiento');
    animContainer.innerHTML = ''; // Limpia el contenedor
    const numParticulas = 30;
    const duracion = 5000; // 5 segundos

    for (let i = 0; i < numParticulas; i++) {
        const particula = document.createElement('span');
        particula.innerHTML = '🔥'; // Emoji de fuego
        particula.style.position = 'absolute';
        particula.style.fontSize = `${Math.random() * 1.5 + 1}rem`;
        particula.style.left = `${Math.random() * 100}%`;
        particula.style.top = `100%`; // Empieza desde abajo
        
        // Animación de movimiento hacia arriba y desvanecimiento
        particula.animate([
            { transform: 'translateY(0)', opacity: 1, filter: 'hue-rotate(0deg)' },
            { transform: 'translateY(-100px)', opacity: 0.1, filter: 'hue-rotate(180deg)' }
        ], {
            duration: duracion,
            delay: Math.random() * 2000,
            iterations: Infinity,
            easing: 'ease-in-out'
        });
        
        animContainer.appendChild(particula);
    }
}

// Inicia las animaciones al cargar la página (opcional)
document.addEventListener('DOMContentLoaded', () => {
    iniciarAnimacionCarbono();
    iniciarAnimacionEnfriamiento();
});