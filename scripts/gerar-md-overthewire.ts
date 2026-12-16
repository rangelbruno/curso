/*
 * Gera os módulos em Markdown da Trilha 8 (OverTheWire Wargames) a partir de src/data/overTheWireData.ts.
 * Uso: node scripts/gerar-md-overthewire.ts
 * A fonte da verdade é o arquivo de dados. Não edite os .md gerados à mão.
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { OTW_MODULES, OTW_WARGAMES } from '../src/data/overTheWireData.ts';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const outDir = join(root, 'modulos', 'overthewire');
mkdirSync(outDir, { recursive: true });

const slug = (s: string) =>
  s
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');

const cell = (s: string) => s.replace(/\|/g, '\\|');
const index: string[] = [];

for (const mod of OTW_MODULES) {
  const lines: string[] = [];
  lines.push(`# Módulo ${mod.number} — ${mod.title}`, '');
  lines.push(`> **Fonte:** ${mod.sourceLabel}, ${mod.timestamp} • **Duração:** ${mod.duration}`, '');
  lines.push(mod.lead, '');
  if (mod.quote) lines.push(`> “${mod.quote.text}”`, `> — ${mod.quote.author}`, '');
  for (const sec of mod.sections) {
    lines.push(`## ${sec.title}`, '');
    for (const p of sec.paragraphs) lines.push(p, '');
    if (sec.table) {
      lines.push(`| ${sec.table.headers.map(cell).join(' | ')} |`);
      lines.push(`| ${sec.table.headers.map(() => '---').join(' | ')} |`);
      for (const r of sec.table.rows) lines.push(`| ${r.map(cell).join(' | ')} |`);
      lines.push('');
    }
    if (sec.bullets) {
      for (const b of sec.bullets) lines.push(b.label ? `- **${b.label}:** ${b.text}` : `- ${b.text}`);
      lines.push('');
    }
    if (sec.callout) lines.push(`> **${sec.callout.title}:** ${sec.callout.text}`, '');
  }
  lines.push('## Verificação de aprendizado', '', `**${mod.quiz.question}**`, '');
  mod.quiz.options.forEach((o, i) => lines.push(`${String.fromCharCode(97 + i)}) ${o}`));
  lines.push(
    '',
    '<details><summary>Resposta</summary>',
    '',
    `**${String.fromCharCode(97 + mod.quiz.correctIndex)})** ${mod.quiz.explanation}`,
    '',
    '</details>',
    '',
  );
  const file = `${mod.number}-${slug(mod.shortTitle)}.md`;
  writeFileSync(join(outDir, file), lines.join('\n'));
  index.push(`| ${mod.number} | [${mod.shortTitle}](${file}) | ${mod.timestamp} |`);
}

const catalogRows = OTW_WARGAMES.map((g) => {
  const access = g.port ? `SSH :${g.port}` : g.httpPattern ? 'HTTP' : g.platform;
  return `| [${g.name}](${g.officialUrl}) | ${g.categoryLabel} | ${g.difficultyLabel} | ${access} | ${g.status} |`;
});

writeFileSync(
  join(outDir, 'README.md'),
  [
    '# Trilha 8 — OverTheWire Wargames (PT-BR)',
    '',
    'Guia de estudo em Português do Brasil baseado em [OverTheWire: Wargames](https://overthewire.org/wargames/).',
    'Arquivos gerados por `node scripts/gerar-md-overthewire.ts` a partir de `src/data/overTheWireData.ts`.',
    'Respeitando as [regras da comunidade](https://overthewire.org/rules/), não publicamos senhas ou spoilers de níveis.',
    '',
    '## Módulos',
    '',
    '| Nº | Módulo | Escopo |',
    '| --- | --- | --- |',
    ...index,
    '',
    '## Catálogo de Wargames',
    '',
    '| Jogo | Categoria | Dificuldade | Acesso | Status |',
    '| --- | --- | --- | --- | --- |',
    ...catalogRows,
    '',
  ].join('\n'),
);

console.log(`${OTW_MODULES.length} módulos gerados em ${outDir}`);
