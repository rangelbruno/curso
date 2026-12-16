// Copia a pasta game/ de cada jogo em jogos/<id>/ para public/jogos/<id>/,
// para o Vite servir no dev e incluir no build. public/jogos/ é gerado (fica fora do git).
import { cpSync, existsSync, readdirSync, rmSync } from 'node:fs';
import { join } from 'node:path';

const root = new URL('..', import.meta.url).pathname;
const src = join(root, 'jogos');
const out = join(root, 'public', 'jogos');
rmSync(out, { recursive: true, force: true });
for (const id of existsSync(src) ? readdirSync(src) : []) {
  const game = join(src, id, 'game');
  if (!existsSync(join(game, 'index.html'))) continue;
  cpSync(game, join(out, id), { recursive: true });
  console.log(`jogo copiado: ${id} → public/jogos/${id}/`);
}
