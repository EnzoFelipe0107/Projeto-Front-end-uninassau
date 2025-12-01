/**
 * Variável global para armazenar a chave de persistência no localStorage.
 * Uso de CONSTANTES em caixa alta para valores que não mudam.
 */
const STORAGE_KEY = 'patrociniosData';

// Referências aos elementos do DOM
const formPatrocinio = document.getElementById('form-patrocinio');
const tabelaBody = document.querySelector('#tabela-patrocinios tbody');
const pSemPatrocinios = document.getElementById('sem-patrocinios');

/**
 * Funções de Gerenciamento de Dados (Persistência)
 * Usando localStorage para simular um banco de dados frontend.
 */

/**
 * Carrega a lista de patrocínios do localStorage.
 * @returns {Array} A lista de patrocínios (ou um array vazio se não houver dados).
 */
const carregarPatrocinios = () => {
    try {
        const data = localStorage.getItem(STORAGE_KEY);
        // Utiliza JSON.parse para converter a string de volta para objeto/array
        return data ? JSON.parse(data) : [];
    } catch (e) {
        console.error("Erro ao carregar dados do localStorage:", e);
        return [];
    }
};

/**
 * Salva a lista de patrocínios atual no localStorage.
 * @param {Array} patrocinios - A lista de patrocínios a ser salva.
 */
const salvarPatrocinios = (patrocinios) => {
    try {
        // Usa JSON.stringify para converter o objeto/array em string para o localStorage
        localStorage.setItem(STORAGE_KEY, JSON.stringify(patrocinios));
    } catch (e) {
        console.error("Erro ao salvar dados no localStorage:", e);
    }
};

/**
 * Funções de Lógica e Renderização da Interface
 */

/**
 * Formata um número para o formato de moeda Real (R$).
 * @param {number} valor - O valor a ser formatado.
 * @returns {string} O valor formatado como moeda.
 */
const formatarMoeda = (valor) => {
    return new Intl.NumberFormat('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    }).format(valor);
};

/**
 * Renderiza a lista de patrocínios na tabela do HTML.
 */
const renderizarPatrocinios = () => {
    const patrocinios = carregarPatrocinios();
    tabelaBody.innerHTML = ''; // Limpa o corpo da tabela antes de renderizar

    if (patrocinios.length === 0) {
        // Exibe a mensagem de "sem patrocínios" e oculta a tabela vazia
        pSemPatrocinios.style.display = 'block';
        return;
    }

    pSemPatrocinios.style.display = 'none'; // Oculta a mensagem

    patrocinios.forEach((patrocinio, index) => {
        // Cria uma nova linha (<tr>)
        const row = tabelaBody.insertRow();
        
        // Insere as células (<td>) com os dados
        row.insertCell().textContent = patrocinio.nome;
        row.insertCell().textContent = formatarMoeda(patrocinio.valor);
        row.insertCell().textContent = patrocinio.condicoes;
        row.insertCell().textContent = patrocinio.resultados;
        
        // Célula de Ações com o botão de exclusão
        const acoesCell = row.insertCell();
        const deleteButton = document.createElement('button');
        deleteButton.textContent = 'Excluir';
        deleteButton.className = 'btn-excluir';
        // Adiciona um listener que chama a função de exclusão passando o ID (ou índice)
        deleteButton.addEventListener('click', () => excluirPatrocinio(index));
        acoesCell.appendChild(deleteButton);
    });
};

/**
 * Lida com o envio do formulário, cadastrando um novo patrocínio.
 * @param {Event} event - O evento de submissão do formulário.
 */
const handleFormSubmit = (event) => {
    event.preventDefault(); // Impede o recarregamento da página

    // Captura os valores do formulário
    const novoPatrocinio = {
        id: Date.now(), // ID único baseado no timestamp (boa prática)
        nome: document.getElementById('nome').value.trim(),
        valor: parseFloat(document.getElementById('valor').value),
        condicoes: document.getElementById('condicoes').value.trim(),
        resultados: document.getElementById('resultados').value.trim(),
    };

    if (novoPatrocinio.nome && !isNaN(novoPatrocinio.valor)) {
        // Carrega a lista atual, adiciona o novo item e salva
        const patrocinios = carregarPatrocinios();
        patrocinios.push(novoPatrocinio);
        salvarPatrocinios(patrocinios);

        formPatrocinio.reset(); // Limpa o formulário após o cadastro
        renderizarPatrocinios(); // Atualiza a tabela
    } else {
        alert('Por favor, preencha todos os campos obrigatórios corretamente.');
    }
};

/**
 * Remove um patrocínio com base no seu índice na lista.
 * @param {number} index - O índice do patrocínio a ser removido.
 */
const excluirPatrocinio = (index) => {
    if (confirm('Tem certeza que deseja excluir este patrocínio?')) {
        let patrocinios = carregarPatrocinios();
        
        // Remove 1 elemento no índice especificado
        patrocinios.splice(index, 1);
        
        salvarPatrocinios(patrocinios);
        renderizarPatrocinios(); // Atualiza a tabela
    }
};

/**
 * Inicialização do Sistema
 * Define os Event Listeners e renderiza os dados iniciais.
 */
const init = () => {
    // Adiciona o listener para o formulário
    formPatrocinio.addEventListener('submit', handleFormSubmit);

    // Carrega e exibe os patrocínios existentes ao iniciar
    renderizarPatrocinios();
};

// Chama a função de inicialização quando o script é carregado
init();