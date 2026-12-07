/*
 * Gera os módulos em Markdown da Trilha 6 (11 conceitos) a partir de src/data/sd11Data.ts.
 * Uso: node scripts/gerar-md-sd11.ts
 * A fonte da verdade é o arquivo de dados. Não edite os .md gerados à mão.
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { SD11_META, SD11_MODULES } from '../src/data/sd11Data.ts';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const outDir = join(root, 'modulos', 'sd-11-conceitos');
mkdirSync(outDir, { recursive: true });

const slug = (s: string) =>
  s
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');

const cell = (s: string) => s.replace(/\|/g, '\\|');

const index: string[] = [];

for (const mod of SD11_MODULES) {
  const meta = SD11_META.find((m) => m.moduleId === mod.id)!;
  const lines: string[] = [];
  lines.push(`# ${mod.title}`, '');
  lines.push(`> **Nível:** ${meta.level} • **Original:** *${meta.original}* • **Duração:** ${mod.duration}`, '');
  lines.push(mod.lead, '');
  if (mod.quote) lines.push(`> **${mod.quote.text}**`, '');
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
    `Laboratório: abra a aba **${meta.number}** no laboratório da trilha na plataforma.`,
    '',
  );
  const file = `${meta.number}-${slug(mod.shortTitle)}.md`;
  writeFileSync(join(outDir, file), lines.join('\n'));
  index.push(`| ${meta.number} | ${meta.level} | [${mod.shortTitle}](${file}) | *${meta.original}* |`);
}

writeFileSync(
  join(outDir, 'README.md'),
  [
    '# Trilha 6 — 11 Conceitos de System Design',
    '',
    'Arquivos gerados por `node scripts/gerar-md-sd11.ts` a partir de `src/data/sd11Data.ts`.',
    'Plano e mapa de referências: [00-referencias-e-plano.md](00-referencias-e-plano.md).',
    '',
    '| Nº | Nível | Módulo | Original |',
    '| --- | --- | --- | --- |',
    ...index,
    '',
  ].join('\n'),
);

console.log(`${SD11_MODULES.length} módulos gerados em ${outDir}`);
