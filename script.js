// Algoritmo de Diagnóstico de Sustentabilidade
function analisarPropriedade() {
    const cultura = document.getElementById('tipo-cultura').value;
    const irrigacao = document.getElementById('tipo-irrigacao').value;
    const manejo = document.getElementById('manejo-solo').value;
    const painel = document.getElementById('painel-resposta');

    // Variáveis de cálculo interno
    let scoreProducao = 0;
    let scoreEcologia = 0;
    let recomendacoes = [];

    // Processamento da Cultura
    if (cultura === 'monocultura') {
        scoreProducao += 60; scoreEcologia += 20;
        recomendacoes.push("Substituir o modelo de monocultura por rotação de culturas para quebrar ciclos de pragas e recuperar nitrogênio natural.");
    } else if (cultura === 'rotacao') {
        scoreProducao += 80; scoreEcologia += 70;
        recomendacoes.push("Excelente manejo de rotação. O próximo passo é mapear a variabilidade química do solo via satélite.");
    } else {
        scoreProducao += 95; scoreEcologia += 95;
        recomendacoes.push("Sistema ILPF detectado. Nível máximo de excelência em mitigação de gases de efeito estufa.");
    }

    // Processamento da Irrigação
    if (irrigacao === 'inundacao') {
        scoreProducao += 50; scoreEcologia += 15;
        recomendacoes.push("Eliminar a aspersão convencional para mitigar a lixiviação de nutrientes e reduzir o desperdício de energia nas bombas.");
    } else if (irrigacao === 'gotejamento') {
        scoreProducao += 85; scoreEcologia += 75;
        recomendacoes.push("O gotejamento atual é eficiente. Recomenda-se integrar a técnica de fertirrigação controlada.");
    } else {
        scoreProducao += 98; scoreEcologia += 95;
        recomendacoes.push("Sensores de umidade ativos evitam o estresse hídrico da planta e preservam o aquífero.");
    }

    // Processamento do Solo
    if (manejo === 'quimico') {
        scoreProducao += 70; scoreEcologia += 25;
        recomendacoes.push("O uso excessivo de NPK químico acidifica a terra. Introduzir bioinsumos bacterianos para fixação biológica.");
    } else if (manejo === 'misto') {
        scoreProducao += 85; scoreEcologia += 65;
        recomendacoes.push("Equilíbrio parcial atingido. Aumentar a proporção de defensivos biológicos em relação aos defensivos químicos.");
    } else {
        scoreProducao += 90; scoreEcologia += 98;
        recomendacoes.push("Uso primoroso de adubação verde. O solo apresenta alta resiliência orgânica.");
    }

    // Médias Finais
    const prodFinal = Math.round(scoreProducao);
    const ecoFinal = Math.round(scoreEcologia);

    // Renderização Dinâmica do Relatório Customizado no DOM
    painel.innerHTML = `
        <div class="relatorio-ativo">
            <h3><i class="fas fa-file-invoice"></i> Relatório Técnico Gerado</h3>
            
            <div class="score-box">
                <div class="score-metric">
                    <span>${prodFinal}%</span>
                    Eficiência de Produção
                </div>
                <div class="score-metric ${ecoFinal < 50 ? 'alerta' : ''}">
                    <span>${ecoFinal}%</span>
                    Preservação Ambiental
                </div>
            </div>

            <h4>Diretrizes Operacionais Recomendadas:</h4>
            <ul class="plan-list">
                ${recomendacoes.map(rec => `<li><i class="fas fa-check-circle"></i> ${rec}</li>`).join('')}
            </ul>
        </div>
    `;
    
    // Altera o estilo da borda quando ativo para mostrar que o cálculo ocorreu
    painel.style.border = "2px solid var(--primary)";
}

// Mecanismo Pró-Acessibilidade: Redimensionamento Dinâmico de Texto
let escalaFonte = 16;
function ajustarFonte(direcao) {
    if (direcao === 'aumentar' && escalaFonte < 24) {
        escalaFonte += 2;
    } else if (direcao === 'diminuir' && escalaFonte > 12) {
        escalaFonte -= 2;
    }
    document.documentElement.style.setProperty('--font-base', escalaFonte + 'px');
}

// Mecanismo Pró-Acessibilidade: Alternador de Alto Contraste Real
function alternarContraste() {
    document.body.classList.toggle('high-contrast-mode');
}