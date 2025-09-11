import { calcularHorasCobrables } from "./calcular-horas-cobrables";

describe("Cálculo de horas cobrables con redondeo hacia arriba", () => {
  test("debe calcular 1 hora cobrable si la diferencia es 30 minutos", () => {
    const entrada = new Date("2025-09-10T09:00:00");
    const salida = new Date("2025-09-10T09:30:00");
    expect(calcularHorasCobrables(entrada, salida)).toBe(1);
  });

  test("debe calcular 2 horas cobrables si la diferencia es 1 hora con 1 minuto", () => {
    const entrada = new Date("2025-09-10T09:00:00");
    const salida = new Date("2025-09-10T10:01:00");
    expect(calcularHorasCobrables(entrada, salida)).toBe(2);
  });

  test("debe calcular 0 horas si la entrada y salida son iguales", () => {
    const entrada = new Date("2025-09-10T09:00:00");
    const salida = new Date("2025-09-10T09:00:00");
    expect(calcularHorasCobrables(entrada, salida)).toBe(0);
  });
});
