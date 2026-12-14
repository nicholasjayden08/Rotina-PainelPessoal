import { useState } from 'react';
import { posicaoDoDia } from '../utils/espiral';
import { toLocalISO } from '../utils/date';
import { useHistoricoCompleto } from '../hooks/useRegistrosAtomicos';

const CORES = {
    PRODUTIVO: '#1D9E75',
    NORMAL: '#378ADD',
    ANSIOSO: '#D85A30',
    CANSADO: '#7F77DD',
    TRISTE: '#D4537E',
};

const contarHabitos = (r) =>
    [r.agua >= 4, r.estudos, r.trabalho, r.academia, r.acordarCedo].filter(Boolean).length;

export default function CeuDoAno({ ano = new Date().getFullYear(), onFechar }) {
    const { historico: registros } = useHistoricoCompleto();
    const [selecionado, setSelecionado] = useState(null);
    const porData = new Map(registros.map((r) => [r.data, r]));
    const totalDias = (new Date(ano, 1, 29).getMonth() === 1) ? 366 : 365;

    const estrelas = [];
    const linhas = [];
    let anterior = null;

    for (let dia = 1; dia <= totalDias; dia++) {
        const data = new Date(ano, 0, dia);
        const registro = porData.get(toLocalISO(data));
        if (!registro) {
            anterior = null;
            continue;
        }
        const habitos = contarHabitos(registro);
        const estrela = { dia, data, registro, habitos, ...posicaoDoDia(dia, totalDias, 300) };
        estrelas.push(estrela);

        if (habitos >= 2) {
            if (anterior) linhas.push([anterior, estrela]);
            anterior = estrela;
        } else {
            anterior = null;
        }
    }

    return (
        <div style={{ position: 'fixed', inset: 0, background: '#191919', color: '#f0efed',
            zIndex: 1000, overflow: 'auto', textAlign: 'center', padding: 16 }}>
            <style>{`@keyframes nascer { from { opacity: 0 } to { opacity: 1 } }`}</style>
            <button onClick={onFechar} style={{ float: 'right' }}>Fechar</button>
            <h2>Céu de {ano}</h2>
            <svg viewBox="0 0 600 600" style={{ width: '100%', maxWidth: 600 }}>
                {linhas.map(([a, b]) => (
                    <line key={b.dia} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke="#f0efed" strokeOpacity="0.3" />
                ))}
                {estrelas.map((e) => (
                    <circle key={e.dia} cx={e.x} cy={e.y} r={1.5 + e.habitos}
                            fill={CORES[e.registro.humor] ?? '#888'}
                            style={{ cursor: 'pointer', animation: `nascer .4s ${e.dia * 8}ms both` }}
                            onClick={() => setSelecionado(e)} />
                ))}
            </svg>
            <p>
                {selecionado
                    ? `${selecionado.data.toLocaleDateString('pt-BR')} · ${selecionado.registro.humor?.toLowerCase() ?? 'sem humor'} · ${selecionado.habitos} hábitos`
                    : 'Toque numa estrela'}
            </p>
        </div>
    );
}