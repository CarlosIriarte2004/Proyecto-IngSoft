export function validarHoraSalida(entrada, salida) {
  if (salida.getTime() < entrada.getTime()) {
    throw new Error("La hora de salida no puede ser anterior a la entrada");
  }
  return true;
}
