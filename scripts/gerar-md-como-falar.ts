/*
 * Gera os módulos em Markdown da Trilha 7 (Como Falar) a partir de src/data/howToSpeakData.ts.
 * Uso: node scripts/gerar-md-como-falar.ts
 * A fonte da verdade é o arquivo de dados. Não edite os .md gerados à mão.
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { HTS_CHECKLIST, HTS_MODULES } from '../src/data/howToSpeakData.ts';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const outDir = join(root, 'modulos', 'como-falar');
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

for (const mod of HTS_MODULES) {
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

const checklist = HTS_CHECKLIST.flatMap((g) => [
  `### ${g.title}`,
  '',
  ...g.items.map((i) => `- [ ] ${i.text} *(módulo ${HTS_MODULES.find((m) => m.id === i.moduleId)?.number})*`),
  '',
]);

writeFileSync(
  join(outDir, 'README.md'),
  [
    '# Trilha 7 — Como Falar',
    '',
    'Baseada na aula [How To Speak](https://ocw.mit.edu/courses/res-tll-005-how-to-speak-january-iap-2018/), de Patrick Winston (MIT OpenCourseWare, CC BY-NC-SA 4.0).',
    'Arquivos gerados por `node scripts/gerar-md-como-falar.ts` a partir de `src/data/howToSpeakData.ts`.',
    '"Págs." são as páginas do PDF da transcrição.',
    '',
    '| Nº | Módulo | Transcrição |',
    '| --- | --- | --- |',
    ...index,
    '',
    '## Checklist do palestrante',
    '',
    ...checklist,
  ].join('\n'),
);

console.log(`${HTS_MODULES.length} módulos gerados em ${outDir}`);
