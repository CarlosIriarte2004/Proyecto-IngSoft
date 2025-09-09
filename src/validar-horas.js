export function validarHoras(entrada, salida) {
  if (salida < entrada) {
    throw new Error("La hora de salida no puede ser anterior a la entrada");
  }
}
