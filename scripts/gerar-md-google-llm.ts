/*
 * Gera os módulos em Markdown da Trilha 9 (Introdução a LLMs — Google Skills) a partir de src/data/googleLlmData.ts.
 * Uso: node scripts/gerar-md-google-llm.ts
 * A fonte da verdade é o arquivo de dados. Não edite os .md gerados à mão.
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { GOOGLE_LLM_MODULES, LLM_GLOSSARY } from '../src/data/googleLlmData.ts';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const outDir = join(root, 'modulos', 'google-llm');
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

for (const mod of GOOGLE_LLM_MODULES) {
  const lines: string[] = [];
  lines.push(`# Módulo ${mod.number} — ${mod.title}`, '');
  lines.push(`> **Fonte:** ${mod.sourceLabel} • ${mod.timestamp} • **Duração:** ${mod.duration}`, '');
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

const glossaryRows = LLM_GLOSSARY.map(
  (g) => `| **${cell(g.term)}** (${cell(g.english)}) | ${cell(g.definition)} |`,
);

writeFileSync(
  join(outDir, 'README.md'),
  [
    '# Trilha 9 — Introdução a Large Language Models (Google Skills, PT-BR)',
    '',
    'Baseada no curso oficial [Introduction to Large Language Models](https://www.skills.google/paths/118/course_templates/539) do Google Skills (trilha *Beginner: Introduction to Generative AI*).',
    'Arquivos gerados por `node scripts/gerar-md-google-llm.ts` a partir de `src/data/googleLlmData.ts`.',
    '',
    '| Nº | Módulo | Unidade |',
    '| --- | --- | --- |',
    ...index,
    '',
    '## Glossário do curso',
    '',
    '| Termo | Definição |',
    '| --- | --- |',
    ...glossaryRows,
    '',
  ].join('\n'),
);

console.log(`${GOOGLE_LLM_MODULES.length} módulos gerados em ${outDir}`);
