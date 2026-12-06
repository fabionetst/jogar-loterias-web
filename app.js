const TOTAL_NUMEROS_LOTOFACIL = 25;
const PRIMOS_LOTOFACIL = [2, 3, 5, 7, 11, 13, 17, 19, 23];
const CENTRO_LOTOFACIL = [7, 8, 9, 12, 13, 14, 17, 18, 19];
const SOMA_IDEAL_MIN = 171;
const SOMA_IDEAL_MAX = 220;
const STORAGE_KEY = 'jogar_loterias_lotofacil_v1';

let dezenasSelecionadas = new Set();
let jogosSalvos = carregarJogosSalvos();

const formGerador          = document.getElementById('form-gerador');
const selectQtdDezenas     = document.getElementById('qtd-dezenas');
const inputQtdJogos        = document.getElementById('qtd-jogos');
const btnLimparVolante     = document.getElementById('btn-limpar-volante');
const btnSalvarJogo        = document.getElementById('btn-salvar-jogo');
const btnLimparSalvos      = document.getElementById('btn-limpar-salvos');

const gradeDezenas         = document.getElementById('grade-dezenas');
const contadorSelecionadas = document.getElementById('contador-selecionadas');
const statParesImpares     = document.getElementById('stat-pares-impares');
const statPrimos           = document.getElementById('stat-primos');
const statSoma             = document.getElementById('stat-soma');
const statMoldura          = document.getElementById('stat-moldura');
const feedbackEstatistico  = document.getElementById('feedback-estatistico');

const listaJogosSalvos     = document.getElementById('lista-jogos-salvos');
const contadorSalvos       = document.getElementById('contador-salvos');

function carregarJogosSalvos() {
    const dados = localStorage.getItem(STORAGE_KEY);
    return dados ? JSON.parse(dados) : [];
}

function salvarNoNavegador() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(jogosSalvos));
}

function formatarDezena(numero) {
    return String(numero).padStart(2, '0');
}

function analisarJogo(numerosOrdenados) {
    let pares = 0;
    let impares = 0;
    let primos = 0;
    let soma = 0;
    let centro = 0;
    let moldura = 0;

    for (const num of numerosOrdenados) {
        soma += num;

        if (num % 2 === 0) pares++;
        else impares++;

        if (PRIMOS_LOTOFACIL.includes(num)) primos++;

        if (CENTRO_LOTOFACIL.includes(num)) centro++;
        else moldura++;
    }

    const equilibrioPares = pares >= 6 && pares <= 9;
    const equilibrioPrimos = primos >= 4 && primos <= 7;
    const equilibrioSoma = soma >= SOMA_IDEAL_MIN && soma <= SOMA_IDEAL_MAX;
    const equilibrioMoldura = moldura >= 8 && moldura <= 11;

    return {
        pares,
        impares,
        primos,
        soma,
        moldura,
        centro,
        equilibrado: equilibrioPares && equilibrioPrimos && equilibrioSoma && equilibrioMoldura
    };
}

function sortearDezenas(quantidade) {
    const universo = Array.from({ length: TOTAL_NUMEROS_LOTOFACIL }, (_, i) => i + 1);

    for (let i = universo.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [universo[i], universo[j]] = [universo[j], universo[i]];
    }

    return universo.slice(0, quantidade).sort((a, b) => a - b);
}

function gerarPalpiteLotofacil(qtdDezenas) {
    if (qtdDezenas === 15) {
        for (let tentativa = 0; tentativa < 40; tentativa++) {
            const candidato = sortearDezenas(qtdDezenas);
            if (analisarJogo(candidato).equilibrado) {
                return candidato;
            }
        }
    }

    return sortearDezenas(qtdDezenas);
}

function desenharVolante() {
    gradeDezenas.innerHTML = '';

    for (let num = 1; num <= TOTAL_NUMEROS_LOTOFACIL; num++) {
        const botao = document.createElement('button');
        botao.type = 'button';
        botao.className = 'dezena-btn';
        botao.textContent = formatarDezena(num);
        botao.dataset.numero = String(num);

        if (dezenasSelecionadas.has(num)) {
            botao.classList.add('selecionada');
        }

        gradeDezenas.appendChild(botao);
    }

    atualizarEstatisticas();
}

function atualizarEstatisticas() {
    const qtdAlvo = Number(selectQtdDezenas.value);
    const ordenadas = Array.from(dezenasSelecionadas).sort((a, b) => a - b);

    contadorSelecionadas.textContent = `${ordenadas.length} / ${qtdAlvo} selecionadas`;

    if (ordenadas.length === 0) {
        statParesImpares.textContent = '0 P / 0 I';
        statPrimos.textContent = '0';
        statSoma.textContent = '0';
        statMoldura.textContent = '0 M / 0 C';
        feedbackEstatistico.textContent = `Selecione ou gere ${qtdAlvo} dezenas para analisar o equilíbrio estatístico do jogo.`;
        return;
    }

    const stats = analisarJogo(ordenadas);

    statParesImpares.textContent = `${stats.pares} P / ${stats.impares} I`;
    statPrimos.textContent = `${stats.primos} primos`;
    statSoma.textContent = String(stats.soma);
    statMoldura.textContent = `${stats.moldura} M / ${stats.centro} C`;

    if (ordenadas.length < qtdAlvo) {
        const faltam = qtdAlvo - ordenadas.length;
        feedbackEstatistico.textContent = `Falta${faltam > 1 ? 'm' : ''} ${faltam} dezena${faltam > 1 ? 's' : ''} para completar a aposta de ${qtdAlvo} números.`;
    } else if (qtdAlvo === 15) {
        feedbackEstatistico.textContent = stats.equilibrado
            ? 'Excelente equilíbrio! Pares, ímpares, primos, soma e moldura dentro da faixa mais sorteada.'
            : 'Combinação válida, porém fora das faixas estatísticas mais comuns (Soma ideal: 171 a 220).';
    } else {
        feedbackEstatistico.textContent = `Aposta de ${qtdAlvo} dezenas pronta para salvar.`;
    }
}

function renderizarJogosSalvos() {
    contadorSalvos.textContent = String(jogosSalvos.length);

    if (jogosSalvos.length === 0) {
        listaJogosSalvos.innerHTML = '<p class="mensagem-vazia">Nenhum jogo salvo ainda.</p>';
        return;
    }

    listaJogosSalvos.innerHTML = jogosSalvos.map((jogo) => {
        const bolinhasHTML = jogo.dezenas
            .map((num) => `<span class="bolinha-mini">${formatarDezena(num)}</span>`)
            .join('');

        return `
            <div class="item-jogo">
                <div>
                    <div class="bolinhas-salvas">${bolinhasHTML}</div>
                    <p class="resumo-jogo-salvo">
                        <strong>${jogo.dezenas.length} dezenas</strong> • 
                        ${jogo.stats.pares}P/${jogo.stats.impares}I • 
                        Primos: ${jogo.stats.primos} • 
                        Soma: ${jogo.stats.soma} • 
                        Moldura: ${jogo.stats.moldura}
                    </p>
                </div>
                <button type="button" class="btn btn-perigo" data-excluir-id="${jogo.id}">
                    Excluir
                </button>
            </div>
        `;
    }).join('');
}

function adicionarJogoSalvo(numerosOrdenados) {
    const stats = analisarJogo(numerosOrdenados);

    jogosSalvos.unshift({
        id: Date.now() + Math.random(),
        dezenas: numerosOrdenados,
        stats
    });

    salvarNoNavegador();
    renderizarJogosSalvos();
}

gradeDezenas.addEventListener('click', (evento) => {
    const botao = evento.target.closest('.dezena-btn');
    if (!botao) return;

    const numero = Number(botao.dataset.numero);
    const qtdMaxima = Number(selectQtdDezenas.value);

    if (dezenasSelecionadas.has(numero)) {
        dezenasSelecionadas.delete(numero);
        botao.classList.remove('selecionada');
    } else {
        if (dezenasSelecionadas.size >= qtdMaxima) {
            alert(`Você já selecionou o limite de ${qtdMaxima} dezenas para esta aposta.`);
            return;
        }
        dezenasSelecionadas.add(numero);
        botao.classList.add('selecionada');
    }

    atualizarEstatisticas();
});

selectQtdDezenas.addEventListener('change', () => {
    const novoLimite = Number(selectQtdDezenas.value);

    while (dezenasSelecionadas.size > novoLimite) {
        const ultimo = Array.from(dezenasSelecionadas).pop();
        dezenasSelecionadas.delete(ultimo);
    }

    desenharVolante();
});

formGerador.addEventListener('submit', (evento) => {
    evento.preventDefault();

    const qtdDezenas = Number(selectQtdDezenas.value);
    const qtdJogos = Math.min(10, Math.max(1, Number(inputQtdJogos.value) || 1));

    let ultimoPalpite = [];

    for (let i = 0; i < qtdJogos; i++) {
        const palpite = gerarPalpiteLotofacil(qtdDezenas);
        ultimoPalpite = palpite;

        if (qtdJogos > 1) {
            adicionarJogoSalvo(palpite);
        }
    }

    dezenasSelecionadas = new Set(ultimoPalpite);
    desenharVolante();
});

btnLimparVolante.addEventListener('click', () => {
    dezenasSelecionadas.clear();
    desenharVolante();
});

btnSalvarJogo.addEventListener('click', () => {
    const qtdAlvo = Number(selectQtdDezenas.value);
    const ordenadas = Array.from(dezenasSelecionadas).sort((a, b) => a - b);

    if (ordenadas.length !== qtdAlvo) {
        alert(`Selecione exatamente ${qtdAlvo} dezenas antes de salvar o jogo.`);
        return;
    }

    adicionarJogoSalvo(ordenadas);
});

listaJogosSalvos.addEventListener('click', (evento) => {
    const botao = evento.target.closest('button[data-excluir-id]');
    if (!botao) return;

    const id = Number(botao.dataset.excluirId);
    jogosSalvos = jogosSalvos.filter((jogo) => jogo.id !== id);
    salvarNoNavegador();
    renderizarJogosSalvos();
});

btnLimparSalvos.addEventListener('click', () => {
    if (jogosSalvos.length === 0) return;
    jogosSalvos = [];
    salvarNoNavegador();
    renderizarJogosSalvos();
});

desenharVolante();
renderizarJogosSalvos();