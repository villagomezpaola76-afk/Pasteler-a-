const inputTotal = document.getElementById('total');
const btnComprar = document.getElementById('comprar');

document.getElementById('pagar').addEventListener('click', () => {

const n1 = Number(document.getElementById('n1').value);
const n2 = Number(document.getElementById('n2').value);
const n3 = Number(document.getElementById('n3').value);
const n4 = Number(document.getElementById('n4').value);
const n5 = Number(document.getElementById('n5').value);
const n6 = Number(document.getElementById('n6').value);
const n7 = Number(document.getElementById('n7').value);
const n8 = Number(document.getElementById('n8').value);
const n9 = Number(document.getElementById('n9').value);
const n10 = Number(document.getElementById('n10').value);
const n11 = Number(document.getElementById('n11').value);
const n12 = Number(document.getElementById('n12').value);
const n13 = Number(document.getElementById('n13').value);
const n14 = Number(document.getElementById('n14').value);
const n15 = Number(document.getElementById('n15').value);
const n16 = Number(document.getElementById('n16').value);
const n17 = Number(document.getElementById('n17').value);
const n18 = Number(document.getElementById('n18').value);
const n19 = Number(document.getElementById('n19').value);
const n20 = Number(document.getElementById('n20').value);
const n21 = Number(document.getElementById('n21').value);
const n22 = Number(document.getElementById('n22').value);
const n23 = Number(document.getElementById('n23').value);
const n24 = Number(document.getElementById('n24').value);

const cantidades = [
n1, n2, n3, n4, n5, n6,
n7, n8, n9, n10, n11, n12,
n13, n14, n15, n16, n17, n18,
n19, n20, n21, n22, n23, n24
];

if (cantidades.some(cantidad => cantidad < 0)) {
document.getElementById('res').textContent =
'No puedes ingresar cantidades negativas.';
return;
}

const resultado = (n1 * 352) + (n2 * 232) + (n3 * 290) + (n4 * 320) + (n5 * 180) + (n6 * 310) +
(n7 * 250) + (n8 * 270) + (n9 * 260) + (n10 * 25) + (n11 * 30) + (n12 * 45) +
(n13 * 50) + (n14 * 55) + (n15 * 60) + (n16 * 40) + (n17 * 35) + (n18 * 45) +
(n19 * 30) + (n20 * 50) + (n21 * 40) + (n22 * 35) + (n23 * 65) + (n24 * 40);

inputTotal.value = resultado;

document.getElementById('res').textContent = '';

btnComprar.style.display = 'inline-block';
});

btnComprar.addEventListener('click', () => {

const totalIngresado = inputTotal.value;

if (totalIngresado.trim() === '' || Number(totalIngresado) <= 0) {
document.getElementById('res').textContent =
'El total a pagar debe ser mayor a 0';
return;
}

const nombre = prompt(
'¡Gracias por tu compra! Por favor, ingresa el nombre de la persona que pasará a recoger el pedido:'
);

if (nombre === null) {
return;
}

if (nombre.trim() === '') {
alert('Por favor, ingresa tu nombre para continuar.');
return;
}

localStorage.setItem('nombreCliente', nombre.trim());

localStorage.setItem('totalGuardado', totalIngresado);

window.location.href = 'VARIABLEPASOTICKET.html';
});