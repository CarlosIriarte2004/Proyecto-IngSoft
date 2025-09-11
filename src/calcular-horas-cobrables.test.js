import { calcularHorasCobrables } from "./calcular-horas-cobrables";

describe("Cálculo de horas cobrables (redondeo hacia arriba)", () => {
  test("cobra 1 hora si la fracción de tiempo es de 15 minutos", () => {
    const entrada = new Date("2025-09-10T10:00:00");
    const salida = new Date("2025-09-10T10:15:00");
    expect(calcularHorasCobrables(entrada, salida)).toBe(1);
  });

  test("cobra 3 horas si la fracción de tiempo es de 2 horas y 1 minuto", () => {
    const entrada = new Date("2025-09-10T10:00:00");
    const salida = new Date("2025-09-10T12:01:00");
    expect(calcularHorasCobrables(entrada, salida)).toBe(3);
  });

  test("cobra 1 hora exacta si es 1 hora justa", () => {
    const entrada = new Date("2025-09-10T10:00:00");
    const salida = new Date("2025-09-10T11:00:00");
    expect(calcularHorasCobrables(entrada, salida)).toBe(1);
  });
});
