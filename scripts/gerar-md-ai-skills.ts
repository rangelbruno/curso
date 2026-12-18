/*
 * Gera os módulos em Markdown da Trilha 10 (Playbook de Habilidades em IA — Google Cloud)
 * a partir de src/data/aiSkillsData.ts.
 * Uso: node scripts/gerar-md-ai-skills.ts
 * A fonte da verdade é o arquivo de dados. Não edite os .md gerados à mão.
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  AI_SKILLS_BENCHMARKS,
  AI_SKILLS_COURSES,
  AI_SKILLS_MODULES,
} from '../src/data/aiSkillsData.ts';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const outDir = join(root, 'modulos', 'ai-skills');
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

for (const mod of AI_SKILLS_MODULES) {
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

const courseRows = AI_SKILLS_COURSES.map(
  (c) => `| Passo ${c.stepNumber} | [${cell(c.title)}](${c.url}) | ${cell(c.audience)} | ${cell(c.outcome)} |`,
);

const benchmarkRows = AI_SKILLS_BENCHMARKS.map(
  (b) => `| **${b.stat}** | ${cell(b.label)} | ${cell(b.step)} |`,
);

writeFileSync(
  join(outDir, 'README.md'),
  [
    '# Trilha 10 — Playbook de Habilidades em IA (Google Cloud, PT-BR)',
    '',
    'Baseada no guia oficial [The AI skills playbook](https://services.google.com/fh/files/misc/the-ai-skills-playbook.pdf) (*Your guide to building an AI-ready workforce*) do Google Cloud.',
    'Arquivos gerados por `node scripts/gerar-md-ai-skills.ts` a partir de `src/data/aiSkillsData.ts`.',
    '',
    '| Nº | Módulo | Seção do Playbook |',
    '| --- | --- | --- |',
    ...index,
    '',
    '## Os 10 cursos recomendados no Playbook',
    '',
    '| Etapa | Curso | Perfil | Resultado |',
    '| --- | --- | --- | --- |',
    ...courseRows,
    '',
    '## Números de pesquisa citados',
    '',
    '| Dado | Achado | Etapa |',
    '| --- | --- | --- |',
    ...benchmarkRows,
    '',
  ].join('\n'),
);

console.log(`${AI_SKILLS_MODULES.length} módulos gerados em ${outDir}`);
