import { useState } from 'react';
import { Calculator, FlaskConical, Gauge } from 'lucide-react';
import { SD_DECISION_SCENARIOS } from '../data/systemDesignData';

function formatBytes(bytes: number): string {
  if (bytes >= 1e15) return `${(bytes / 1e15).toFixed(2)} PB`;
  if (bytes >= 1e12) return `${(bytes / 1e12).toFixed(2)} TB`;
  if (bytes >= 1e9) return `${(bytes / 1e9).toFixed(2)} GB`;
  if (bytes >= 1e6) return `${(bytes / 1e6).toFixed(2)} MB`;
  if (bytes >= 1e3) return `${(bytes / 1e3).toFixed(2)} KB`;
  return `${bytes.toFixed(0)} B`;
}

function formatNumber(n: number): string {
  if (n >= 1e9) return `${(n / 1e9).toFixed(2)}B`;
  if (n >= 1e6) return `${(n / 1e6).toFixed(2)}M`;
  if (n >= 1e3) return `${(n / 1e3).toFixed(1)}K`;
  return n.toFixed(1);
}

export function SystemDesignLabView() {
  const [answers, setAnswers] = useState<Record<string, string>>({});

  // Calculadora Back-of-the-Envelope
  const [dauMillions, setDauMillions] = useState<number>(10);
  const [reqsPerUser, setReqsPerUser] = useState<number>(20);
  const [peakFactor, setPeakFactor] = useState<number>(3);
  const [payloadKb, setPayloadKb] = useState<number>(50);
  const [writePct, setWritePct] = useState<number>(10);
  const [years, setYears] = useState<number>(5);

  // Calculadora de Disponibilidade
  const [serviceAvail, setServiceAvail] = useState<number>(99.9);
  const [seriesCount, setSeriesCount] = useState<number>(3);
  const [parallelCount, setParallelCount] = useState<number>(2);

  const totalReqsDay = dauMillions * 1_000_000 * reqsPerUser;
  const avgQps = totalReqsDay / 86_400;
  const peakQps = avgQps * peakFactor;
  const writeQps = avgQps * (writePct / 100);
  const peakBandwidthBytesSec = peakQps * payloadKb * 1024;
  const dailyWriteStorageBytes = totalReqsDay * (writePct / 100) * payloadKb * 1024;
  const totalStorageBytes = dailyWriteStorageBytes * 365 * years;

  const p = serviceAvail / 100;
  const seriesAvail = Math.pow(p, seriesCount) * 100;
  const parallelAvail = (1 - Math.pow(1 - p, parallelCount)) * 100;
  const downtimeYearMin = (1 - seriesAvail / 100) * 365 * 24 * 60;

  const correctCount = SD_DECISION_SCENARIOS.filter((s) => answers[s.id] === s.answer).length;

  return (
    <div>
      <div className="top-meta">
        <span className="pill coral">
          <FlaskConical size={13} /> Laboratório de System Design
        </span>
        <span className="pill">
          Decisões corretas: {correctCount}/{SD_DECISION_SCENARIOS.length}
        </span>
      </div>

      <h1 className="module-title">Simuladores & Decisões de Arquitetura</h1>
      <p className="module-lead">
        Treine estimativas Back-of-the-Envelope, matemática de disponibilidade em série/paralelo e escolha as
        soluções arquiteturais corretas para cenários reais de produção.
      </p>

      <section className="card">
        <div className="card-title">
          <Calculator size={18} color="var(--accent-blue)" />
          Calculadora Back-of-the-Envelope (Cap. 13b)
        </div>
        <p style={{ color: 'var(--text-muted)', fontSize: 14, marginTop: 0 }}>
          Ajuste os parâmetros de um sistema hipotético e veja instantaneamente QPS médio/pico, banda e
          armazenamento necessário (usando 1 dia = 86.400 s).
        </p>

        <div className="grid-3">
          <label className="input-card">
            <span className="input-label">DAU (milhões/dia)</span>
            <input
              type="number"
              min={0.1}
              step={1}
              value={dauMillions}
              onChange={(e) => setDauMillions(Math.max(0.1, Number(e.target.value) || 0.1))}
              className="num-input"
            />
          </label>
          <label className="input-card">
            <span className="input-label">Requisições / usuário / dia</span>
            <input
              type="number"
              min={1}
              step={5}
              value={reqsPerUser}
              onChange={(e) => setReqsPerUser(Math.max(1, Number(e.target.value) || 1))}
              className="num-input"
            />
          </label>
          <label className="input-card">
            <span className="input-label">Fator de pico (x média)</span>
            <input
              type="number"
              min={1}
              max={20}
              step={0.5}
              value={peakFactor}
              onChange={(e) => setPeakFactor(Math.max(1, Number(e.target.value) || 1))}
              className="num-input"
            />
          </label>
          <label className="input-card">
            <span className="input-label">Tamanho médio payload (KB)</span>
            <input
              type="number"
              min={0.5}
              step={10}
              value={payloadKb}
              onChange={(e) => setPayloadKb(Math.max(0.5, Number(e.target.value) || 0.5))}
              className="num-input"
            />
          </label>
          <label className="input-card">
            <span className="input-label">% de escritas persistidas</span>
            <input
              type="number"
              min={1}
              max={100}
              step={5}
              value={writePct}
              onChange={(e) => setWritePct(Math.min(100, Math.max(1, Number(e.target.value) || 1)))}
              className="num-input"
            />
          </label>
          <label className="input-card">
            <span className="input-label">Retenção (anos)</span>
            <input
              type="number"
              min={1}
              max={20}
              step={1}
              value={years}
              onChange={(e) => setYears(Math.max(1, Number(e.target.value) || 1))}
              className="num-input"
            />
          </label>
        </div>

        <div className="grid-3" style={{ marginTop: 14 }}>
          <div className="sub-card">
            <div className="input-label">QPS Médio / Pico</div>
            <div style={{ fontSize: 22, fontWeight: 700, color: 'var(--accent-green)', marginTop: 4 }}>
              {formatNumber(avgQps)} / {formatNumber(peakQps)} req/s
            </div>
            <div style={{ fontSize: 12, color: 'var(--text-dim)', marginTop: 4 }}>
              Escritas médias: {formatNumber(writeQps)}/s
            </div>
          </div>
          <div className="sub-card">
            <div className="input-label">Banda de Pico Estimada</div>
            <div style={{ fontSize: 22, fontWeight: 700, color: 'var(--accent-blue)', marginTop: 4 }}>
              {formatBytes(peakBandwidthBytesSec)}/s
            </div>
            <div style={{ fontSize: 12, color: 'var(--text-dim)', marginTop: 4 }}>
              ~{((peakBandwidthBytesSec * 8) / 1e9).toFixed(2)} Gbps no pico
            </div>
          </div>
          <div className="sub-card">
            <div className="input-label">Armazenamento em {years} ano(s)</div>
            <div style={{ fontSize: 22, fontWeight: 700, color: 'var(--accent-amber)', marginTop: 4 }}>
              {formatBytes(totalStorageBytes)}
            </div>
            <div style={{ fontSize: 12, color: 'var(--text-dim)', marginTop: 4 }}>
              {formatBytes(dailyWriteStorageBytes)}/dia novos
            </div>
          </div>
        </div>
      </section>

      <section className="card">
        <div className="card-title">
          <Gauge size={18} color="var(--accent-green)" />
          Matemática da Disponibilidade: Série vs Paralelo (Cap. 08)
        </div>
        <div className="grid-3">
          <label className="input-card">
            <span className="input-label">SLA por componente (%)</span>
            <select
              value={serviceAvail}
              onChange={(e) => setServiceAvail(Number(e.target.value))}
              className="num-input"
            >
              <option value={99}>99% (dois noves)</option>
              <option value={99.9}>99,9% (três noves)</option>
              <option value={99.95}>99,95%</option>
              <option value={99.99}>99,99% (quatro noves)</option>
            </select>
          </label>
          <label className="input-card">
            <span className="input-label">Serviços em SÉRIE na requisição</span>
            <input
              type="number"
              min={1}
              max={20}
              value={seriesCount}
              onChange={(e) => setSeriesCount(Math.min(20, Math.max(1, Number(e.target.value) || 1)))}
              className="num-input"
            />
          </label>
          <label className="input-card">
            <span className="input-label">Réplicas em PARALELO</span>
            <input
              type="number"
              min={1}
              max={5}
              value={parallelCount}
              onChange={(e) => setParallelCount(Math.min(5, Math.max(1, Number(e.target.value) || 1)))}
              className="num-input"
            />
          </label>
        </div>
        <div className="grid-2" style={{ marginTop: 14 }}>
          <div className="sub-card" style={{ borderColor: 'var(--accent-coral)' }}>
            <div className="input-label">Cadeia em SÉRIE ({seriesCount} passos)</div>
            <div style={{ fontSize: 22, fontWeight: 700, color: 'var(--accent-coral)', marginTop: 4 }}>
              {seriesAvail.toFixed(4)}%
            </div>
            <div style={{ fontSize: 12.5, color: 'var(--text-muted)', marginTop: 4 }}>
              Downtime anual esperado: ~{downtimeYearMin < 60 ? `${downtimeYearMin.toFixed(1)} min` : `${(downtimeYearMin / 60).toFixed(1)} horas`}/ano
            </div>
          </div>
          <div className="sub-card" style={{ borderColor: 'var(--accent-green)' }}>
            <div className="input-label">Redundância em PARALELO ({parallelCount} cópias)</div>
            <div style={{ fontSize: 22, fontWeight: 700, color: 'var(--accent-green)', marginTop: 4 }}>
              {parallelAvail.toFixed(6)}%
            </div>
            <div style={{ fontSize: 12.5, color: 'var(--text-muted)', marginTop: 4 }}>
              Só falha se todas as {parallelCount} réplicas independentes caírem juntas.
            </div>
          </div>
        </div>
      </section>

      <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 30, fontWeight: 400, margin: '34px 0 8px' }}>
        Desafios de Decisão Arquitetural
      </h2>
      <p style={{ color: 'var(--text-muted)', marginTop: 0 }}>
        Escolha a melhor decisão técnica para cada cenário real de produção:
      </p>

      {SD_DECISION_SCENARIOS.map((item, idx) => {
        const picked = answers[item.id];
        const isCorrect = picked === item.answer;

        return (
          <div className="card" key={item.id}>
            <div style={{ fontSize: 12, fontFamily: 'var(--font-mono)', color: 'var(--text-dim)' }}>
              CENÁRIO {String(idx + 1).padStart(2, '0')}
            </div>
            <p style={{ fontSize: 16, fontWeight: 500, margin: '6px 0 14px' }}>{item.scenario}</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {item.options.map((opt) => {
                const active = picked === opt.id;
                let cls = 'btn';
                if (active && isCorrect) cls += ' success';
                return (
                  <button
                    key={opt.id}
                    className={cls}
                    style={
                      active && !isCorrect
                        ? { borderColor: 'var(--accent-coral)', background: 'var(--accent-coral-soft)' }
                        : undefined
                    }
                    onClick={() => setAnswers((prev) => ({ ...prev, [item.id]: opt.id }))}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
            {picked && (
              <div className={`callout ${isCorrect ? 'ok' : 'danger'}`} style={{ marginBottom: 0 }}>
                <strong>{isCorrect ? 'Correto! ' : 'Quase lá — '}</strong>
                {item.explanation}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
