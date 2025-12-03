const tiempoTrabajo = document.getElementById('tiempoTrabajo');
const tasaGanancia = document.getElementById('tasaGanancia');
const costoVida = document.getElementById('costoVida');
const nose = document.getElementById('nose');

const acumulacion = document.getElementById('acumulacion');
const disminucion = document.getElementById('resultado');

const btnCalcular = document.getElementById('btn-calcular');
const btnSimular = document.getElementById('btn-simular');
const btndisminucion = document.getElementById("btn-disminuacion");

btnCalcular.addEventListener("click", () => {
    const t = parseFloat(tiempoTrabajo.value);
    const g = parseFloat(tasaGanancia.value);
    const c = parseFloat(costoVida.value);

    const resultado = t - c + g;

    disminucion.textContent = resultado.toFixed(2);
    if (!isNaN(resultado)) 
    {nose.value=resultado.toFixed(2);}
});

btnSimular.addEventListener("click", () => {
    const t = parseFloat(tiempoTrabajo.value);
    const g = parseFloat(tasaGanancia.value);
    const c = parseFloat(costoVida.value);
    const n = parseFloat(nose.value);
    
    if(isNaN(n)){n=0;}

    const resultado = t + c + n;

    acumulacion.textContent = resultado.toFixed(2);
});

btndisminucion.addEventListener("click", () => {
    const t = parseFloat(tiempoTrabajo.value);
    const g = parseFloat(tasaGanancia.value);
    const c = parseFloat(costoVida.value);
    const n = parseFloat(nose.value);
    
    if(isNaN(n)){n=0;}

    const resultado = t + c - n;

    acumulacion.textContent = resultado.toFixed(2);
});