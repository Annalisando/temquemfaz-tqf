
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
        alert('Cadastro demonstrativo realizado com sucesso!');
    });
}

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

    arquivosSelecionados.forEach((arquivo, indice) => {
        const leitor = new FileReader();

        leitor.onload = (event) => {
            const container = document.createElement('div');
            container.classList.add('fotoPreview');

            const imagem = document.createElement('img');
            imagem.src = event.target.result;
            imagem.alt = 'Foto selecionada';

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
        };

        leitor.readAsDataURL(arquivo);
    });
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

// Cancela a publicação e limpa os campos
if (btnCancelar) {
    btnCancelar.addEventListener('click', () => {
        arquivosSelecionados = [];
        atualizarInputFotos();
        mostrarPreviewFotos();

        const txtDescricao = document.querySelector('#txtDescricao');

        if (txtDescricao) {
            txtDescricao.value = '';
        }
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
        alert('Publicação demonstrativa realizada com sucesso!');
    });
}

/* ==========================================
          HOME: MENU LATERAL TABLET
          BOTÃO HAMBÚRGUER E X
========================================== */

// Seleciona os elementos do menu lateral
const btnMenuTablet = document.querySelector('#btnMenuTablet');
const btnFecharMenuTablet = document.querySelector('#btnFecharMenuTablet');
const sidebarDireita = document.querySelector('.bordaDireita');

// Verifica se os elementos existem
if (btnMenuTablet && btnFecharMenuTablet && sidebarDireita) {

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

    // Fecha ao sair da resolução de tablet
    window.addEventListener('resize', () => {
        if (window.innerWidth > 744 || window.innerWidth < 467) {
            fecharSidebarDireita();
        }
    });
}
