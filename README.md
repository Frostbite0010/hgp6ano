# 6.º Ano – Viagem por Portugal (HGP com Luso/Lusa) 🦊🧭

[🇵🇹 Português](#-português) · [🇬🇧 English](#-english)

App online: **https://frostbite0010.github.io/hgp6ano/**

---

## 🇵🇹 Português

### O que é
Uma app web offline para ajudar alunos do **6.º ano** a rever e treinar **História e Geografia de Portugal (HGP)** para os testes, seguindo os domínios do currículo português (do século XVIII até Portugal Hoje).

Nasceu como um projeto de apoio ao estudo, pensado especialmente para crianças com dificuldades de aprendizagem que precisam de mais tempo, menos ruído visual e muito incentivo: perguntas curtas, 2–3 opções claras, dicas e resumos acessíveis em qualquer pergunta, voz em português europeu (`pt-PT`) com velocidade lenta, e zero castigos (sem temporizadores nem "game over"). **A Lusa / O Luso** (uma raposa exploradora inspirada na Lusitânia) acompanha o aluno do princípio ao fim — na primeira vez, o aluno escolhe se prefere **a Lusa** ou **o Luso** (e pode mudar a qualquer altura no guarda-roupa).

### O que tem
- **8 Unidades completas** (organizadas por época com separadores **Sécs. XVIII–XIX**, **Século XX** e **Portugal Hoje**):
  1. **Unidade 1 (D4.1):** Portugal no século XVIII *(Brasil, ouro, D. João V, Barroco, sociedade de ordens, Inquisição, Terramoto de 1755 e Marquês de Pombal)*
  2. **Unidade 2 (D4.2):** O triunfo do liberalismo *(Revolução Francesa, Bloqueio Continental, Invasões Francesas, Sinédrio, Revolução de 1820, Constituição de 1822, Independência do Brasil e Guerra Civil)*
  3. **Unidade 3 (D4.3):** Portugal na 2.ª metade do séc. XIX *(Regeneração, agricultura, indústria, Fontismo, comunicações, população, êxodo rural, burguesia/operariado e direitos humanos)*
  4. **Unidade 4 (D5.1):** A revolução republicana *(Mapa cor-de-rosa, Ultimato inglês, Regicídio, 5 de Outubro de 1910, Constituição de 1911, medidas republicanas e 28 de Maio de 1926)*
  5. **Unidade 5 (D5.2):** Os anos da ditadura *(Salazar, Estado Novo, Deus/Pátria/Família, censura, PIDE, escola, oposição e Guerra Colonial)*
  6. **Unidade 6 (D5.3):** O 25 de Abril e a Democracia *(MFA, cravos, Constituição de 1976, Poder Central/Regional/Local, descolonização, UE, ONU, PALOP/CPLP e NATO)*
  7. **Unidade 7 (D6.1–6.2):** A população e os lugares *(Censos, NUTS, indicadores demográficos, envelhecimento, litoralização, povoamento rural e urbano)*
  8. **Unidade 8 (D6.3–6.5):** Economia, Turismo e Mundo *(População ativa, setores primário/secundário/terciário, energias renováveis, turismo, património/UNESCO, transportes e globalização)*
- **Cada unidade inclui:**
  - **Palavras-chave (4 + 4):** cartões visuais com áudio e prática em blocos curtos;
  - **Aprender e Praticar:** mini-lições passo a passo com *"Truque da Lusa / do Luso"*, pergunta de aquecimento sem estrelas e exercícios de escolha múltipla, escrita tolerante (aceita acentos em falta com lembrete, 1 letra trocada sem perder tentativa e modo *"Usar letras"*) e ordenação cronológica;
  - **Leitura interativa:** leitura frase a frase com áudio, **Foco de leitura** (atenua as linhas à volta) e botão *"Ver a frase no texto"*;
  - **Escrever:** escrita guiada com inícios de frase, banco de palavras, **Modo passo a passo**, lista de verificação com ✓ verdes em tempo real e exemplo;
  - **Teste final:** 12 perguntas misturadas da unidade.
- **⏳ Linha do Tempo & "Antes ou Depois?":** cronologia interativa de 1706 a 2002 com áudio e mini-jogo sem temporizador para treinar a ordem histórica.
- **🗺️ Mapa Interativo de Portugal & "Desafio do Mapa":** mapa SVG de Portugal Continental, Açores e Madeira com pontos clicáveis e desafio de localização.
- **✨ Sabias que… & Níveis de Explorador:** curiosidades diárias do manual e patentes que sobem com as estrelas (*Aprendiz de Explorador → Mestre de HGP*).
- **Desafios da Lusa / do Luso:** repetição espaçada — as perguntas falhadas voltam até acertar 2 vezes seguidas à primeira.
- **Jogos de prémio** (sem temporizador nem derrotas): **Jogo da memória**, **Rebenta os balões** e **Roda da sorte**.
- **Guarda-roupa, Quarto, 24 Cartas de Portugal e 24 Medalhas:** recompensas com moedas ganhas ao estudar e ao recuperar erros.
- **Área dos pais** (protegida por PIN de 4 números): percentagem de acertos à primeira, perguntas mais difíceis, histórico, textos escritos, abrir/fechar unidades e relatório pronto a partilhar por WhatsApp ou email.
- **Modo claro e modo escuro** (`☀️ / 🌙`) com fontes desenhadas para facilidade de leitura (**Lexend** e **Baloo 2**).
- **100% offline (PWA):** pode ser instalada no tablet como uma app.

### Privacidade
Não há contas, publicidade nem recolha de dados. O progresso, as estrelas, o histórico e o código dos pais ficam **guardados apenas no próprio dispositivo** (`localStorage` com prefixo `hgp6_`, isolado de outras apps). Nada é enviado para nenhum servidor.

### Instalar no tablet (Android / Family Link)
1. Se o Chrome da criança só permite sites aprovados, aprova o endereço na app Family Link → Controlos → Google Chrome → Sites aprovados.
2. Abre `https://frostbite0010.github.io/hgp6ano/` no Chrome do tablet.
3. Menu (⋮) → **Instalar app** (ou *Adicionar ao ecrã principal*).
4. Abre uma vez com internet; depois funciona totalmente offline.

### Atualizar (ex.: adicionar uma matriz de teste)
1. Atualiza `index.html` no repositório.
2. Incrementa `VERSION` em `sw.js` (por exemplo, `hgp6-v3` → `hgp6-v4`).
3. O tablet recebe automaticamente a nova versão da próxima vez que abrir com internet, mantendo todo o progresso.

### Ficheiros
| Ficheiro | Função |
|---|---|
| `index.html` | Toda a app: conteúdos, ilustrações SVG, fontes embutidas, estilos e código |
| `sw.js` | Cache offline (Service Worker) |
| `manifest.webmanifest` | Nome, ícones e cores da app instalada |
| `icons/` | Ícones da app |

### Nota
Projeto educativo pessoal e sem fins comerciais, criado para apoiar o estudo de HGP do 6.º ano em Portugal.

---

## 🇬🇧 English

### What it is
An offline-first study web app designed to help **6th-grade students in Portugal** (ages 11–12), especially learners with learning difficulties (dyslexia, dysgraphia, ADHD, working-memory load), study **História e Geografia de Portugal (HGP)**.

Built with low cognitive load, dyslexia-friendly typography (**Lexend** + **Baloo 2**), European Portuguese (`pt-PT`) read-aloud with slow/normal speed toggle, zero timers, and zero punishment. **Luso / Lusa** (an explorer fox named after *Lusitânia*) accompanies the student throughout — selectable as girl (*a Lusa*) or boy (*o Luso*).

### Features
- **8 Complete Curriculum Units** organized across **18th–19th Centuries (D4)**, **20th Century (D5)**, and **Portugal Today (D6)**, each with:
  - **Chunked Key Terms (4 + 4)** with flashcards, audio, and local voice repetition;
  - **Step-by-step Visual Lessons** with memory tricks, no-stakes quick checks, inline cheat sheets, multiple choice, forgiving typing (Portuguese accent forgiveness, free 1-letter near-miss retry, and letter-tile mode), and timeline ordering;
  - **Interactive Reading** with sentence-by-sentence TTS, **Reading Focus** mode, and evidence highlighting;
  - **Scaffolded Writing** with sentence starters, word bank, **Step-by-step mode**, live green-tick checklist, and model answer;
  - **Final Test** (12 mixed questions per unit).
- **⏳ Interactive Timeline & "Antes ou Depois?":** 1706–2002 Portuguese timeline with audio and a calm chronological mini-game.
- **🗺️ Interactive Map of Portugal & "Desafio do Mapa":** inline SVG map of Mainland Portugal, Azores, and Madeira with clickable historical/geographical pins and a map challenge.
- **Spaced-Repetition Challenges, Zero-Timer Reward Games, Wardrobe, Room, 24 Portugal Fact Cards, 24 Badges, Streaks with Shields**, and a **PIN-protected Parents' Area** with unit lock/unlock controls and 1-click WhatsApp/email progress reports.
- **Warm Light & Dark Mode** (`☀️ / 🌙`) and **100% Offline PWA** installable on Android tablets / Family Link.

### Privacy
No accounts, no ads, no tracking, no backend. All progress and the parents' PIN live strictly on the device in `localStorage` (namespaced under `hgp6_` so it never collides with other apps on the same GitHub Pages domain).

### Updating
1. Update `index.html`.
2. Bump `VERSION` in `sw.js` (e.g., `hgp6-v3` → `hgp6-v4`).
3. Installed tablets automatically receive the update next time they open online without losing progress.

### Note
Personal, non-commercial educational project created to support 6th-grade HGP study in Portugal.
