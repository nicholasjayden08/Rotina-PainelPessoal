export function posicaoDoDia(dia, totalDias, centro) {
    const t = (dia - 1) / (totalDias - 1);
    const angulo = t * 4 * 2 * Math.PI - Math.PI / 2;
    const raio = 40 + t * 240;
    return {
        x: centro + raio * Math.cos(angulo),
        y: centro + raio * Math.sin(angulo),
    };
}