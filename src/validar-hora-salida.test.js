import { validarHoraSalida } from "./validar-hora-salida";

describe("Validación de que la hora de salida no sea menor que la entrada", () => {
  test("debe lanzar error si la hora de salida es anterior a la de entrada", () => {
    const entrada = new Date("2025-09-10T09:00:00");
    const salida = new Date("2025-09-10T08:00:00");
    expect(() => validarHoraSalida(entrada, salida)).toThrow("La hora de salida no puede ser anterior a la entrada");
  });

  test("no debe lanzar error si la hora de salida es igual o posterior a la de entrada", () => {
    const entrada = new Date("2025-09-10T09:00:00");
    const salida = new Date("2025-09-10T09:05:00");
    expect(validarHoraSalida(entrada, salida)).toBe(true);
  });
});
