# Módulo 08 — Vortex, Manpage, Drifter, FormulaOne e o Arquivo Histórico (Semtex / HES)

> **Fonte:** OverTheWire Avançado, Jogos Avançados + Offline • **Duração:** 9 min

Para quem já superou a escada binária básica, o OverTheWire mantém desafios avançados de C, rede e leitura de manpages — além de preservar máquinas históricas de conferências europeias.

## Os quatro jogos online avançados

Esses jogos testam maturidade em programação de baixo nível, leitura minuciosa de especificações e pensamento investigativo sem roteiro:

| Jogo | Porta SSH | Níveis | Perfil do desafio |
| --- | --- | --- | --- |
| Vortex | 2228 | 27 (0→26*) | Começa com cliente TCP em little-endian antes do SSH; envolve C, heap e exploração avançada. |
| Manpage | 2224 | 7 | Auditoria C focada em armadilhas reais descritas nas manpages Linux (inspirado em Ilja). |
| Drifter | 2230 | 16 | Mesma linha técnica avançada do Vortex, focado em sistemas e binários. |
| FormulaOne | 2232 | 7 | O código do primeiro nível está em outro wargame no mesmo servidor — descubra qual! |

## Offline e Released: Semtex e conferências Hackito Ergo Sum (HES)

O Semtex (porta 2229) entrou em estado offline em 16/08/2022, mas seu histórico cobre rede, reversa e combinatória. Já os jogos da série HES (2010 a 2013) foram liberados para rodar localmente em máquina virtual:

- **HES2010 (dirty-underwear.com):** VM liberada em 2012 com site local em http://192.168.66.66 e instructions.txt na imagem.
- **Abraxas (HES2011) e Monxla (HES2012):** Imagens de disco / LiveCD autocontidas para rodar isoladas em VirtualBox ou QEMU.
- **Kishi (HES2013 / NSC2013):** Empacotado via Vagrant ("vagrant init StevenVanAcker/kishi && vagrant up"), expondo portas 6622, 6680 e 3322 com containers LXC internos.

> **Dica para rodar os jogos Released:** Sempre isole redes de VMs antigas de CTF em modo Host-Only ou rede interna no VirtualBox/QEMU antes de executar.

## Verificação de aprendizado

**Qual é o primeiro passo investigativo exigido logo na descrição oficial do FormulaOne?**

a) Decodificar uma string Base64 na página inicial igual ao Krypton 0.
b) Descobrir qual outro wargame do OverTheWire está hospedado no mesmo servidor para acessar o código-fonte do primeiro nível.
c) Subir uma box Vagrant chamada StevenVanAcker/formulaone.

<details><summary>Resposta</summary>

**b)** A descrição oficial do FormulaOne informa que o código-fonte do nível 0 fica acessível ao logar em outro wargame hospedado no mesmo servidor físico/IP.

</details>
