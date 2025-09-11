import { aplicarTarifaBase } from "./aplicar-tarifa-base";

describe("Aplicación de la tarifa base diurna (Bs 10.00 por hora)", () => {
  test("debe cobrar Bs 10.00 por una hora exacta", () => {
    const horas = 1; 
    expect(aplicarTarifaBase(horas)).toBe(10); 
  });

  test("debe cobrar Bs 30.00 por 3 horas", () => {
    const horas = 3; 
    expect(aplicarTarifaBase(horas)).toBe(30); 
  });

  test("debe cobrar Bs 30.00 por 2.5 horas (redondeo hacia arriba)", () => {
    const horas = 2.5; 
    expect(aplicarTarifaBase(horas)).toBe(30); 
  });
});
