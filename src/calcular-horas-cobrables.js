export function calcularHorasCobrables(entrada, salida) {
  const diferenciaMs = salida.getTime() - entrada.getTime();

  if (diferenciaMs <= 0) return 0;

  const diferenciaHoras = diferenciaMs / (1000 * 60 * 60);
  return Math.ceil(diferenciaHoras);
}
