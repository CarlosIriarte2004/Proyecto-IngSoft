import { calcularTarifaDiurna } from "./calcular-tarifa-diurna";

describe("Cálculo de tarifa base diurna", () => {
  test("debe calcular el total multiplicando las horas cobrables por Bs 10.00", () => {
    expect(calcularTarifaDiurna(1)).toBe(10);
    expect(calcularTarifaDiurna(3)).toBe(30);
    expect(calcularTarifaDiurna(0)).toBe(0);
  });
});
