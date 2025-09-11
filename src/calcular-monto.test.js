import { calcularMontoTotal } from './calcular-monto.js';

jest.mock('./dividir-tramos.js', () => ({
    dividirTramosDiurnoNocturno: jest.fn(),
}));

import { dividirTramosDiurnoNocturno } from './dividir-tramos.js';

describe('calcularMontoTotal', () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    test('retorna penalidad si ticket perdido es true', () => {
        const entrada = '2025-09-10T10:00:00';
        const salida = '2025-09-10T11:00:00';
        const resultado = calcularMontoTotal(entrada, salida, true);
        expect(resultado).toBe(80);
        expect(dividirTramosDiurnoNocturno).not.toHaveBeenCalled();
    });

    test('calcula monto correctamente con horas diurnas y nocturnas', () => {
        
        dividirTramosDiurnoNocturno.mockReturnValue({ minutosDiurno: 90, minutosNocturno: 30 });

        const entrada = '2025-09-10T05:30:00';
        const salida = '2025-09-10T07:30:00';

        const resultado = calcularMontoTotal(entrada, salida);
        expect(resultado).toBe(25);
        expect(dividirTramosDiurnoNocturno).toHaveBeenCalledWith(entrada, salida);
    });

    test('aplica tope máximo diario si el total excede el límite', () => {
        
        dividirTramosDiurnoNocturno.mockReturnValue({ minutosDiurno: 6000, minutosNocturno: 0 }); 

        const entrada = '2025-09-10T00:00:00';
        const salida = '2025-09-10T23:59:59';

        const resultado = calcularMontoTotal(entrada, salida);
        expect(resultado).toBeLessThanOrEqual(100); 
    });
});
