import { validarHoraSalida } from "./ingresar-hora-salida";

describe("Ingreso de fecha y hora de salida", () => {
  test("debe permitir ingresar una hora de salida válida", () => {
    const entrada = new Date("2025-09-10T08:00:00");
    const salida = new Date("2025-09-10T09:00:00");
    expect(validarHoraSalida(entrada, salida)).toBe(true);
  });

  test("debe lanzar error si la hora de salida es anterior a la de entrada", () => {
    const entrada = new Date("2025-09-10T09:00:00");
    const salida = new Date("2025-09-10T08:00:00");
    expect(() => validarHoraSalida(entrada, salida)).toThrow("La hora de salida no puede ser anterior a la entrada");
  });
});
