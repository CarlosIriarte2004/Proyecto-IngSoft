import { dividirTramosDiurnoNocturno } from './dividir-tramos.js';

const TARIFA_DIURNA = 10;  
const TARIFA_NOCTURNA = 5; 
const TOPE_DIARIO = 100;  
const PENALIDAD_TICKET_PERDIDO = 80;

export function calcularMontoTotal(entrada, salida, ticketPerdido = false) {
    if (ticketPerdido) return PENALIDAD_TICKET_PERDIDO;

    const { minutosDiurno, minutosNocturno } = dividirTramosDiurnoNocturno(entrada, salida);

    
    const horasDiurnas = Math.ceil(minutosDiurno / 60);
    const horasNocturnas = Math.ceil(minutosNocturno / 60);

    let total = (horasDiurnas * TARIFA_DIURNA) + (horasNocturnas * TARIFA_NOCTURNA);

    
    if (total > TOPE_DIARIO) total = TOPE_DIARIO;

    return parseFloat(total.toFixed(2));
}
