const TARIFA_BASE_DIURNA = 10.0;

export function calcularTarifaDiurna(horasCobrables) {
  return horasCobrables * TARIFA_BASE_DIURNA;
}
