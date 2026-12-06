# Jogar Loterias Web

Aplicação web front-end para geração inteligente e análise estatística de palpites de loteria, iniciada com foco na **Lotofácil (01 a 25)** e estruturada para evoluir em ciclos incrementais.

## ⚠️ Aviso Legal

Esta aplicação foi desenvolvida exclusivamente para fins de estudo, entretenimento e análise estatística combinatória. 

- **Sem garantia de resultados:** Os sorteios das loterias são eventos totalmente aleatórios e independentes. O uso das métricas estatísticas ou dos palpites gerados **não garante acertos nem premiações**.
- **Sem vínculo oficial:** Este projeto é independente, não possui qualquer relação com a Caixa Econômica Federal e não efetua registros de apostas reais.
- **Jogo responsável:** Utilize a ferramenta apenas como apoio recreativo e jogue com responsabilidade.

🔗 **Acesse a aplicação online:** [https://fabionetst.github.io/jogar-loterias-web/](https://fabionetst.github.io/jogar-loterias-web/)

---

## Funcionalidades Atuais (v1.0 — Lotofácil)

- **Volante Interativo (01 a 25):** Marcação manual ou geração automática para apostas de 15 a 20 dezenas.
- **Gerador com Filtro Estatístico:** Prioriza combinações equilibradas dentro das faixas históricas mais frequentes da Lotofácil.
- **Análise Estatística em Tempo Real:**
  - Distribuição de **Pares e Ímpares**
  - Contagem de **Números Primos** (`02, 03, 05, 07, 11, 13, 17, 19, 23`)
  - **Soma Total** das dezenas selecionadas (faixa ideal: `171` a `220`)
  - Proporção entre **Moldura e Centro** do volante
- **Persistência Local:** Salvamento e gerenciamento de palpites no navegador via `LocalStorage`.
- **Interface Responsiva:** Layout adaptável para desktop e dispositivos móveis.

---

## Roadmap de Evolução

- [x] **v1.0 — Base Lotofácil:** Volante interativo, gerador equilibrado, métricas estatísticas, persistência em `LocalStorage` e deploy no GitHub Pages.
- [ ] **v1.1 — Conferidor de Resultados:** Inserção das 15 dezenas sorteadas de um concurso oficial para comparar automaticamente com todos os jogos salvos e destacar pontuações (11 a 15 acertos).
- [ ] **v1.2 — Dezenas Fixas e Excluídas:** Filtros estratégicos para fixar dezenas obrigatórias e excluir números indesejados antes do sorteio automático.
- [ ] **v1.3 — Exportação e Compartilhamento:** Cópia formatada dos bilhetes para WhatsApp e exportação em arquivos `.txt` / `.csv`.
- [ ] **v2.0 — Expansão de Modalidades:** Suporte para **Mega-Sena** (01 a 60) e **Quina** (01 a 80), com adaptação dinâmica do volante e regras estatísticas específicas de cada jogo.
- [ ] **v3.0 — Migração para TypeScript:** Refatoração da lógica para TypeScript (`app.ts`) com tipagem estrita de apostas, modalidades e resultados.

---

## Tecnologias Utilizadas

- **HTML5:** Estrutura semântica e acessível (`header`, `main`, `section`, `article`, `aside`, `footer`).
- **CSS3:** Estilização modular com variáveis CSS, Flexbox, CSS Grid e Media Queries.
- **JavaScript (ES6+):** Manipulação do DOM, algoritmo de embaralhamento Fisher-Yates e `LocalStorage`.
- **Git & GitHub Pages:** Controle de versão e hospedagem estática.

---

## Como Executar Localmente

1. Clone o repositório:
   ```bash
   git clone [https://github.com/fabionetst/jogar-loterias-web.git](https://github.com/fabionetst/jogar-loterias-web.git)