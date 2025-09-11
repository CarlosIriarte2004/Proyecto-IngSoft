export function calcularHorasCobrables(entrada, salida) {
  const ms = salida - entrada;  
  const horas = ms / (1000 * 60 * 60);  
  return Math.ceil(horas);
}
