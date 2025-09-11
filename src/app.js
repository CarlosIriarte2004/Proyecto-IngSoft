
document.getElementById('tarifa-form').addEventListener('submit', function (event) {
  event.preventDefault(); // Previene recargar la página al enviar el formulario

  const errorMsg = document.getElementById('error-msg');
  const resultado = document.getElementById('resultado');


  errorMsg.textContent = '';
  resultado.textContent = '';


  const entrada = document.getElementById('fecha-entrada').value;
  const salida = document.getElementById('fecha-salida').value;
  const ticketPerdido = document.getElementById('ticket-perdido').checked;

  if (!entrada || !salida) {
    errorMsg.textContent = 'Por favor ingresa las fechas y horas de entrada y salida.';
    return;
  }

  const fechaEntrada = new Date(entrada);
  const fechaSalida = new Date(salida);


  if (fechaSalida < fechaEntrada) {
    errorMsg.textContent = 'La fecha y hora de salida no pueden ser anteriores a la de entrada.';
    return;
  }

 
  if (ticketPerdido) {
    resultado.textContent = 'Monto a pagar: Bs 80.00 (penalidad por ticket perdido)';
    return;
  }


  const msPorHora = 60 * 60 * 1000;
  let horas = Math.ceil((fechaSalida - fechaEntrada) / msPorHora);
  let monto = horas * 10;

  resultado.textContent = `Monto a pagar: Bs ${monto.toFixed(2)}`;
});


document.getElementById('limpiar-btn').addEventListener('click', function () {
  document.getElementById('tarifa-form').reset();
  document.getElementById('error-msg').textContent = '';
  document.getElementById('resultado').textContent = '';
});
