/* ==========================================
        AVISO DE VERSÃO DEMONSTRATIVA
   (site somente front-end, sem back-end)
========================================== */

// Mensagem padrão exibida em todos os botões ainda não concluídos
const MENSAGEM_PADRAO = 'Esta funcionalidade ainda não está disponível, pois o site está em desenvolvimento.';

// Controla o tempo de exibição do aviso
let avisoTimer = null;
let avisoElemento = null;

// Cria os estilos do aviso (assim não depende do CSS)
function criarEstilosAviso() {
    if (document.querySelector('#estiloAvisoDemo')) return;

    const estilo = document.createElement('style');
    estilo.id = 'estiloAvisoDemo';
    estilo.textContent = `
        .avisoDemo {
            position: fixed;
            top: 20px;
            left: 50%;
            transform: translate(-50%, -20px);
            z-index: 9999;
            display: flex;
            align-items: flex-start;
            gap: 12px;
            width: calc(100% - 32px);
            max-width: 420px;
            padding: 14px 16px;
            background: #FFFFFF;
            border: 1px solid #F97316;
            border-left: 5px solid #F97316;
            border-radius: 12px;
            box-shadow: 0 6px 24px rgba(0, 0, 0, 0.18);
            font-family: 'Roboto', 'Segoe UI', Arial, sans-serif;
            opacity: 0;
            visibility: hidden;
            transition: opacity 0.3s ease, transform 0.3s ease, visibility 0.3s ease;
        }
        .avisoDemo.visivel {
            opacity: 1;
            visibility: visible;
            transform: translate(-50%, 0);
        }
        .avisoDemo > i {
            margin-top: 2px;
            font-size: 18px;
            color: #F97316;
        }
        .avisoDemo .avisoTexto {
            flex: 1;
            min-width: 0;
        }
        .avisoDemo strong {
            display: block;
            margin-bottom: 3px;
            font-size: 14px;
            color: #2E2E2E;
        }
        .avisoDemo p {
            margin: 0;
            font-size: 13px;
            line-height: 1.4;
            color: #6B7280;
        }
        .avisoDemo .btnFecharAviso {
            flex-shrink: 0;
            width: 24px;
            height: 24px;
            border: none;
            border-radius: 50%;
            background: transparent;
            color: #6B7280;
            font-size: 14px;
            cursor: pointer;
        }
        .avisoDemo .btnFecharAviso:hover {
            background: #E8E8E8;
            color: #000000;
        }
        @media (max-width: 466px) {
            .avisoDemo {
                top: 12px;
                padding: 12px 14px;
            }
            .avisoDemo strong {
                font-size: 13px;
            }
            .avisoDemo p {
                font-size: 12px;
            }
        }
    `;
    document.head.appendChild(estilo);
}

// Cria o elemento do aviso uma única vez
function obterAviso() {
    if (avisoElemento) return avisoElemento;

    criarEstilosAviso();

    avisoElemento = document.createElement('div');
    avisoElemento.className = 'avisoDemo';
    avisoElemento.setAttribute('role', 'status');
    avisoElemento.setAttribute('aria-live', 'polite');
    avisoElemento.innerHTML =
        '<i class="fa-solid fa-circle-info" aria-hidden="true"></i>' +
        '<div class="avisoTexto">' +
            '<strong>Versão demonstrativa</strong>' +
            '<p></p>' +
        '</div>' +
        '<button type="button" class="btnFecharAviso" aria-label="Fechar aviso">' +
            '<i class="fa-solid fa-xmark" aria-hidden="true"></i>' +
        '</button>';

    // Fecha ao clicar no X
    avisoElemento.querySelector('.btnFecharAviso').addEventListener('click', esconderAviso);

    // Evita que cliques no aviso fechem outros menus
    avisoElemento.addEventListener('click', (event) => {
        event.stopPropagation();
    });

    document.body.appendChild(avisoElemento);
    return avisoElemento;
}

// Esconde o aviso
function esconderAviso() {
    if (!avisoElemento) return;
    avisoElemento.classList.remove('visivel');
    clearTimeout(avisoTimer);
}

// Mostra o aviso com uma mensagem
function mostrarAviso(mensagem = MENSAGEM_PADRAO) {
    const aviso = obterAviso();

    aviso.querySelector('p').textContent = mensagem;
    aviso.classList.add('visivel');

    clearTimeout(avisoTimer);
    avisoTimer = setTimeout(esconderAviso, 4500);
}

// Botões e links que ainda não têm função real
const seletoresDemonstrativos = [
    'button[data-requer-login]',
    '.baixarApp',
    '#btnEditarPerfil',
    '.navFiltro button',
    '.btnGoogle',
    '.lembrarSenha a',
    '.searchMain i',
    '.searchMobilePost i',
    '.inputAside i',
    'a[href="#"]'
].join(',');

// Mostra o aviso ao clicar em qualquer um deles
document.addEventListener('click', (event) => {
    const alvo = event.target.closest(seletoresDemonstrativos);

    if (!alvo) return;

    event.preventDefault();
    mostrarAviso();
});

// Mostra o aviso ao pesquisar (Enter)
['#searchMain', '#searchAside', '#searchMobilePost'].forEach((seletor) => {
    const campo = document.querySelector(seletor);

    if (!campo) return;

    campo.addEventListener('keydown', (event) => {
        if (event.key === 'Enter') {
            event.preventDefault();
            mostrarAviso();
        }
    });
});

// Envio demonstrativo do login
const formLogin = document.querySelector('.formLogin');

if (formLogin) {
    formLogin.addEventListener('submit', (event) => {
        event.preventDefault();
        mostrarAviso();
    });
}

/* ==========================================
                CADASTRO
========================================== */

// Seleciona os tipos de conta
const tiposConta = document.querySelectorAll('input[name="tipoConta"]');

// Seleciona as seções adicionais
const dadosEmpresa = document.querySelector('#dadosEmpresa');
const dadosProfissional = document.querySelector('#dadosProfissional');

// Atualiza os campos conforme o tipo de conta
function atualizarCampos() {
    const tipoSelecionado = document.querySelector('input[name="tipoConta"]:checked');

    if (!tipoSelecionado) return;

    if (dadosEmpresa) {
        const empresaSelecionada = tipoSelecionado.value === 'empresa';
        dadosEmpresa.style.display = empresaSelecionada ? 'block' : 'none';

        dadosEmpresa.querySelectorAll('input').forEach((campo) => {
            campo.disabled = !empresaSelecionada;
            campo.required = empresaSelecionada;
        });
    }

    if (dadosProfissional) {
        const profissionalSelecionado = tipoSelecionado.value === 'profissional';
        dadosProfissional.style.display = profissionalSelecionado ? 'block' : 'none';

        dadosProfissional.querySelectorAll('input').forEach((campo) => {
            campo.disabled = !profissionalSelecionado;
            campo.required = profissionalSelecionado;
        });
    }
}

tiposConta.forEach((tipo) => {
    tipo.addEventListener('change', atualizarCampos);
});

atualizarCampos();

// Envio demonstrativo do cadastro
const formCadastro = document.querySelector('#formCadastro');

if (formCadastro) {
    formCadastro.addEventListener('submit', (event) => {
        event.preventDefault();
        mostrarAviso();
    });
}

// Botão de mostrar/ocultar senha
document.querySelectorAll('.btnVerSenha').forEach((botao) => {
    botao.addEventListener('click', () => {
        const campo = botao.closest('.campoInput').querySelector('input');
        const icone = botao.querySelector('i');
        const mostrar = campo.type === 'password';

        campo.type = mostrar ? 'text' : 'password';
        botao.setAttribute('aria-pressed', String(mostrar));
        botao.setAttribute('aria-label', mostrar ? 'Ocultar senha' : 'Mostrar senha');
        icone.classList.toggle('fa-eye', !mostrar);
        icone.classList.toggle('fa-eye-slash', mostrar);
    });
});

/* ==========================================
                  HOME
           MENU LATERAL ESQUERDO
========================================== */

// Seleciona o menu lateral esquerdo
const asideEsquerda = document.querySelector('.asideEsquerda');

// Expande o menu ao passar o mouse
if (asideEsquerda) {
    asideEsquerda.addEventListener('mouseenter', () => {
        asideEsquerda.classList.add('expandida');
    });

    // Recolhe o menu ao retirar o mouse
    asideEsquerda.addEventListener('mouseleave', () => {
        asideEsquerda.classList.remove('expandida');
    });
}

/* ==========================================
            MENU: PÁGINA ATUAL
========================================== */

// Identifica o nome da página atual
const nomePagina = window.location.pathname.split('/').pop();

// Marca o item correspondente à página atual
function marcarPaginaAtual() {
    const itensMenu = document.querySelectorAll('.menuNavegacao .itemMenu');

    itensMenu.forEach((item) => {
        const link = item.getAttribute('href');

        if (!link) return;

        const paginaLink = link.split('/').pop();

        if (paginaLink === nomePagina) {
            item.classList.add('ativo');
        } else {
            item.classList.remove('ativo');
        }
    });
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', marcarPaginaAtual);
} else {
    marcarPaginaAtual();
}

/* ==========================================
             PUBLICAR POST
            PRÉ-VISUALIZAÇÃO
========================================== */

// Seleciona os elementos de publicação
const inputFotos = document.querySelector('#inputFotos');
const previewFotos = document.querySelector('#previewFotos');
const cardUpload = document.querySelector('.cardUpload');
const btnCancelar = document.querySelector('.btnCancelar');

// Armazena as fotos selecionadas
let arquivosSelecionados = [];

// Atualiza o input com os arquivos selecionados
function atualizarInputFotos() {
    if (!inputFotos) return;

    const transferencia = new DataTransfer();

    arquivosSelecionados.forEach((arquivo) => {
        transferencia.items.add(arquivo);
    });

    inputFotos.files = transferencia.files;
}

// Exibe as fotos selecionadas
function mostrarPreviewFotos() {
    if (!previewFotos) return;

    previewFotos.innerHTML = '';

    // Esconde o texto de upload quando já existem fotos
    if (cardUpload) {
        cardUpload.classList.toggle('temFotos', arquivosSelecionados.length > 0);
    }

    arquivosSelecionados.forEach((arquivo, indice) => {
        const container = document.createElement('div');
        container.classList.add('fotoPreview');

        const imagem = document.createElement('img');
        imagem.alt = 'Foto selecionada';

        const leitor = new FileReader();

        leitor.onload = (event) => {
            imagem.src = event.target.result;
        };

        leitor.readAsDataURL(arquivo);

        const btnRemover = document.createElement('button');
        btnRemover.type = 'button';
        btnRemover.classList.add('btnRemoverFoto');
        btnRemover.innerHTML = '<i class="fa-solid fa-xmark" aria-hidden="true"></i>';
        btnRemover.setAttribute('aria-label', 'Remover foto');

        btnRemover.addEventListener('click', () => {
            arquivosSelecionados.splice(indice, 1);
            atualizarInputFotos();
            mostrarPreviewFotos();
        });

        container.appendChild(imagem);
        container.appendChild(btnRemover);
        previewFotos.appendChild(container);
    });

    // Botão para adicionar mais fotos (até 6)
    if (arquivosSelecionados.length > 0 && arquivosSelecionados.length < 6) {
        const btnAdicionar = document.createElement('button');
        btnAdicionar.type = 'button';
        btnAdicionar.classList.add('addMaisFoto');
        btnAdicionar.innerHTML = '<i class="fa-solid fa-plus" aria-hidden="true"></i><span>Adicionar</span>';
        previewFotos.appendChild(btnAdicionar);
    }
}

// Adiciona as fotos selecionadas
function adicionarFotos(arquivos) {
    const arquivosValidos = Array.from(arquivos).filter((arquivo) => {
        return arquivo.type === 'image/png' || arquivo.type === 'image/jpeg';
    });

    arquivosValidos.forEach((arquivo) => {
        if (arquivosSelecionados.length < 6) {
            arquivosSelecionados.push(arquivo);
        }
    });

    atualizarInputFotos();
    mostrarPreviewFotos();
}

// Evento de seleção de fotos
if (inputFotos) {
    inputFotos.addEventListener('change', (event) => {
        adicionarFotos(event.target.files);
    });
}

// Abre o seletor de arquivos ao clicar no espaço de upload
if (cardUpload && inputFotos) {
    cardUpload.addEventListener('click', (event) => {
        if (event.target.closest('.btnRemoverFoto')) return;

        // Com fotos já adicionadas, só o botão "Adicionar" abre o seletor
        if (arquivosSelecionados.length > 0 && !event.target.closest('.addMaisFoto')) return;

        inputFotos.click();
    });
}

// Permite arrastar e soltar fotos
if (cardUpload) {
    cardUpload.addEventListener('dragover', (event) => {
        event.preventDefault();
        cardUpload.classList.add('arrastando');
    });

    cardUpload.addEventListener('dragleave', () => {
        cardUpload.classList.remove('arrastando');
    });

    cardUpload.addEventListener('drop', (event) => {
        event.preventDefault();
        cardUpload.classList.remove('arrastando');
        adicionarFotos(event.dataTransfer.files);
    });
}

// Contador de caracteres da descrição
const campoDescricao = document.querySelector('#txtDescricao');
const qtdCarac = document.querySelector('#qtdCarac');

function atualizarContador() {
    if (!campoDescricao || !qtdCarac) return;
    const limite = campoDescricao.maxLength > 0 ? campoDescricao.maxLength : 500;
    qtdCarac.textContent = campoDescricao.value.length + '/' + limite;
}

if (campoDescricao) {
    campoDescricao.addEventListener('input', atualizarContador);
    atualizarContador();
}

// Cancela a publicação e limpa os campos
if (btnCancelar) {
    btnCancelar.addEventListener('click', () => {
        arquivosSelecionados = [];
        atualizarInputFotos();
        mostrarPreviewFotos();

        if (campoDescricao) {
            campoDescricao.value = '';
        }

        atualizarContador();
    });
}

/* ==========================================
             PUBLICAR POST
             ENVIO DEMONSTRATIVO
========================================== */

// Seleciona o botão de publicar
const btnPublicar = document.querySelector('.btnPublicar');

// Envio demonstrativo da publicação
if (btnPublicar) {
    btnPublicar.addEventListener('click', (event) => {
        event.preventDefault();
        mostrarAviso();
    });
}

/* ==========================================
     HOME: MENU LATERAL DIREITO (TABLET/CELULAR)
          BOTÃO HAMBÚRGUER E X
========================================== */

// Seleciona os elementos do menu lateral
const btnMenuTablet = document.querySelector('#btnMenuTablet');
const btnFecharMenuTablet = document.querySelector('#btnFecharMenuTablet');
const sidebarDireita = document.querySelector('.bordaDireita');

// Abre a barra lateral
function abrirSidebarDireita() {
    sidebarDireita.classList.add('aberta');
    btnMenuTablet.setAttribute('aria-expanded', 'true');
}

// Fecha a barra lateral
function fecharSidebarDireita() {
    sidebarDireita.classList.remove('aberta');
    btnMenuTablet.setAttribute('aria-expanded', 'false');
}

// Verifica se os elementos existem
if (btnMenuTablet && btnFecharMenuTablet && sidebarDireita) {

    // Abre ao clicar no botão hambúrguer
    btnMenuTablet.addEventListener('click', (event) => {
        event.stopPropagation();
        abrirSidebarDireita();
    });

    // Fecha ao clicar no botão X
    btnFecharMenuTablet.addEventListener('click', (event) => {
        event.stopPropagation();
        fecharSidebarDireita();
    });

    // Fecha ao clicar fora da barra lateral
    document.addEventListener('click', (event) => {
        const clicouNaSidebar = sidebarDireita.contains(event.target);
        const clicouNoBotao = btnMenuTablet.contains(event.target);

        if (!clicouNaSidebar && !clicouNoBotao) {
            fecharSidebarDireita();
        }
    });

    // Fecha ao pressionar ESC
    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') {
            fecharSidebarDireita();
        }
    });

    // Fecha ao ir para a resolução de desktop
    window.addEventListener('resize', () => {
        if (window.innerWidth > 744) {
            fecharSidebarDireita();
        }
    });
}
