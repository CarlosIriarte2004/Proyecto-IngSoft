import { validarHoras } from "./validar-horas";

describe("Validación de horas", () => {
  test("lanza error si la salida es antes que la entrada", () => {
    const entrada = new Date("2025-09-09T10:00:00");
    const salida = new Date("2025-09-09T09:59:59");

    expect(() => validarHoras(entrada, salida))
      .toThrow("La hora de salida no puede ser anterior a la entrada");
  });

  test("no lanza error si la salida es igual a la entrada", () => {
    const entrada = new Date("2025-09-09T10:00:00");
    const salida = new Date("2025-09-09T10:00:00");

    expect(() => validarHoras(entrada, salida)).not.toThrow();
  });

  test("no lanza error si la salida es después de la entrada", () => {
    const entrada = new Date("2025-09-09T10:00:00");
    const salida = new Date("2025-09-09T10:05:00");

    expect(() => validarHoras(entrada, salida)).not.toThrow();
  });
});
