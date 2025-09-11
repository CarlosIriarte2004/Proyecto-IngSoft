export function dividirTramosDiurnoNocturno(entrada, salida) {
    const inicioDiurno = 6;
    const finDiurno = 22;

    let minutosDiurno = 0;
    let minutosNocturno = 0;

    let current = new Date(entrada);
    let end = new Date(salida);

    while (current < end) {
        let hour = current.getHours();

        let limite;
        if (hour >= inicioDiurno && hour < finDiurno) {
            limite = new Date(current);
            limite.setHours(finDiurno, 0, 0, 0);
        } else {
            limite = new Date(current);
            if (hour >= finDiurno) {
                limite.setDate(limite.getDate() + 1);
            }
            limite.setHours(inicioDiurno, 0, 0, 0);
        }

        if (limite > end) {
            limite = end;
        }

        let diffMs = limite.getTime() - current.getTime();
        let diffMin = diffMs / (1000 * 60);

        if (hour >= inicioDiurno && hour < finDiurno) {
            minutosDiurno += diffMin;
        } else {
            minutosNocturno += diffMin;
        }

        current = limite;
    }

    return { minutosDiurno, minutosNocturno };
}
