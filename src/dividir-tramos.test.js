import { dividirTramosDiurnoNocturno } from './dividir-tramos.js';

describe('dividirTramosDiurnoNocturno', () => {
    test('calcula minutos diurnos y nocturnos correctamente en el mismo día', () => {
        const entrada = new Date('2025-09-10T05:00:00');
        const salida = new Date('2025-09-10T07:00:00');

        const resultado = dividirTramosDiurnoNocturno(entrada, salida);

        expect(resultado.minutosDiurno).toBeCloseTo(60);
        expect(resultado.minutosNocturno).toBeCloseTo(60);
    });

    test('calcula minutos correctamente cruzando medianoche', () => {
        const entrada = new Date('2025-09-10T21:00:00');
        const salida = new Date('2025-09-11T07:00:00');

        const resultado = dividirTramosDiurnoNocturno(entrada, salida);

        expect(resultado.minutosDiurno).toBeCloseTo(120);
        expect(resultado.minutosNocturno).toBeCloseTo(480);
    });

    test('calcula minutos nocturnos completos si está todo en nocturno', () => {
        const entrada = new Date('2025-09-10T23:00:00');
        const salida = new Date('2025-09-11T05:00:00');

        const resultado = dividirTramosDiurnoNocturno(entrada, salida);

        expect(resultado.minutosDiurno).toBeCloseTo(0);
        expect(resultado.minutosNocturno).toBeCloseTo(360);
    });
});
