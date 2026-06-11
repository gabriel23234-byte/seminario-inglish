/**
 * GERENCIADOR DA APRESENTAÇÃO (PADRÃO DRY & MODULARIZAÇÃO RÍGIDA)
 */

// Define o índice base do slide atual controlado globalmente pelo sistema de eventos
let currentSlideIndex = 0;

// Cache estático do DOM para evitar consultas redundantes e lentidão (Princípio DRY)
const DOM = {
    slides: document.querySelectorAll('.slide'),
    panel: document.getElementById('ui-panel'),
    counter: document.getElementById('page-indicator'),
    nextBtn: document.getElementById('next-slide-btn'),
    prevBtn: document.getElementById('prev-slide-btn'),
    startBtn: document.getElementById('start-presentation-btn')
};

// Calcula a quantidade real de páginas de conteúdo subtraindo o slide da capa
const totalContentPages = DOM.slides.length - 1;

/**
 * Função Centralizada de Renderização (A espinha dorsal DRY do projeto)
 * Responsável exclusiva por atualizar classes de visibilidade e disparar atualizações secundárias.
 */
function renderActiveSlide() {
    // Passa varrendo todos os slides do HTML e adiciona/remove a classe ativa dinamicamente
    DOM.slides.forEach((slide, index) => {
        slide.classList.toggle('active', index === currentSlideIndex);
    });
    
    // Invoca de forma isolada a sincronização do painel de controle
    syncNavigationPanel();
}

/**
 * Sincronizador de Estados Visuais do Painel Inferior
 * Trata as regras de exibição e alteração de string dos botões e contadores textuais de navegação.
 */
function syncNavigationPanel() {
    const isCover = currentSlideIndex === 0; // Verifica se o usuário está na capa
    const isLast = currentSlideIndex === DOM.slides.length - 1; // Verifica se o usuário está no fim

    // Oculta completamente a barra inferior se estiver na capa; caso contrário, exibe como bloco fixo
    DOM.panel.style.display = isCover ? 'none' : 'block';
    
    // Atualiza a string do elemento do contador na interface (Ex: "3 / 6")
    DOM.counter.textContent = `${currentSlideIndex} / ${totalContentPages}`;
    
    // Altera dinamicamente o comportamento textual e icônico do botão de avançar no fim da jornada
    DOM.nextBtn.innerHTML = isLast ? "Restart &olarr;" : "Next &rarr;";
}

/**
 * Interface limpa de disparo para avançar a navegação (Event Trigger)
 */
function handleNextNavigation() {
    // Se o slide atual for menor que o limite final, soma +1, caso contrário reseta o contador para 0
    currentSlideIndex = (currentSlideIndex < DOM.slides.length - 1) ? currentSlideIndex + 1 : 0;
    renderActiveSlide(); // Atualiza a tela imediatamente
}

/**
 * Interface limpa de disparo para retroceder a navegação (Event Trigger)
 */
function handleBackNavigation() {
    // Permite retroceder apenas se o usuário não estiver na capa inicial
    if (currentSlideIndex > 0) {
        currentSlideIndex--;
        renderActiveSlide(); // Atualiza a tela imediatamente
    }
}

// Vinculação estruturada de escuta de eventos nativos após o carregamento completo do DOM
document.addEventListener('DOMContentLoaded', () => {
    // Escuta de cliques direcionada individualmente para funções especializadas de escopo único
    DOM.startBtn.addEventListener('click', handleNextNavigation);
    DOM.nextBtn.addEventListener('click', handleNextNavigation);
    DOM.prevBtn.addEventListener('click', handleBackNavigation);
    
    // Configura preventivamente o estado de exibição inicial oculto das barras de navegação
    syncNavigationPanel();
});