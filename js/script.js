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
    '.enviar-orca',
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
 
// Seleciona as seções adicionais e o que muda conforme o tipo
const dadosEmpresa = document.querySelector('#dadosEmpresa');
const dadosProfissional = document.querySelector('#dadosProfissional');
const lblEmail = document.querySelector('#lblEmail');
const msgErroCadastro = document.querySelector('#msgErro');
 
// Mostra ou esconde um bloco e ativa/desativa os campos dentro dele
// (campo desativado não é validado nem enviado)
function ativarBloco(bloco, ativo) {
    if (!bloco) return;
 
    bloco.hidden = !ativo;
 
    bloco.querySelectorAll('input, textarea').forEach((campo) => {
        campo.disabled = !ativo;
    });
}
 
// Atualiza os campos conforme o tipo de conta
function atualizarCampos() {
    const tipoSelecionado = document.querySelector('input[name="tipoConta"]:checked');
    const tipo = tipoSelecionado ? tipoSelecionado.value : null;
 
    ativarBloco(dadosEmpresa, tipo === 'empresa');
    ativarBloco(dadosProfissional, tipo === 'profissional');
 
    if (lblEmail) {
        lblEmail.textContent = tipo === 'empresa' ? 'E-mail da empresa' : 'E-mail';
    }
}
 
tiposConta.forEach((tipo) => {
    tipo.addEventListener('change', atualizarCampos);
});
 
// Estado inicial (nenhum tipo selecionado: tudo escondido e desativado)
atualizarCampos();
 
// Máscara do CNPJ
const campoCnpj = document.querySelector('#txtCnpj');
 
if (campoCnpj) {
    campoCnpj.addEventListener('input', () => {
        let v = campoCnpj.value.replace(/\D/g, '').slice(0, 14);
        v = v.replace(/^(\d{2})(\d)/, '$1.$2');
        v = v.replace(/^(\d{2})\.(\d{3})(\d)/, '$1.$2.$3');
        v = v.replace(/\.(\d{3})(\d)/, '.$1/$2');
        v = v.replace(/(\d{4})(\d)/, '$1-$2');
        campoCnpj.value = v;
    });
}
 
// Máscara do telefone
const campoTelefone = document.querySelector('#telFone');
 
if (campoTelefone) {
    campoTelefone.addEventListener('input', () => {
        let v = campoTelefone.value.replace(/\D/g, '').slice(0, 11);
 
        if (v.length > 10) {
            v = v.replace(/^(\d{2})(\d{5})(\d{0,4}).*/, '($1) $2-$3');
        } else if (v.length > 6) {
            v = v.replace(/^(\d{2})(\d{4})(\d{0,4}).*/, '($1) $2-$3');
        } else if (v.length > 2) {
            v = v.replace(/^(\d{2})(\d{0,5})/, '($1) $2');
        } else if (v.length > 0) {
            v = v.replace(/^(\d{0,2})/, '($1');
        }
 
        campoTelefone.value = v;
    });
}
 
// Confere os dígitos verificadores do CNPJ
function cnpjValido(valor) {
    const cnpj = valor.replace(/\D/g, '');
 
    if (cnpj.length !== 14 || /^(\d)\1+$/.test(cnpj)) return false;
 
    const calcular = (quantidade) => {
        const pesos = quantidade === 12
            ? [5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2]
            : [6, 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2];
        const soma = pesos.reduce((total, peso, i) => total + Number(cnpj[i]) * peso, 0);
        const resto = soma % 11;
        return resto < 2 ? 0 : 11 - resto;
    };
 
    return calcular(12) === Number(cnpj[12]) && calcular(13) === Number(cnpj[13]);
}
 
// Consulta o CNPJ na Receita Federal (via BrasilAPI)
// Retorna { ok: true, dados } ou { ok: false, motivo }
async function consultarCnpjReceita(valor) {
    const cnpj = valor.replace(/\D/g, '');
 
    const controle = new AbortController();
    const limite = setTimeout(() => controle.abort(), 8000); // 8 segundos
 
    try {
        const resposta = await fetch(`https://brasilapi.com.br/api/cnpj/v1/${cnpj}`, {
            signal: controle.signal
        });
 
        if (resposta.status === 404 || resposta.status === 400) {
            return { ok: false, motivo: 'CNPJ não encontrado na Receita Federal.' };
        }
 
        if (!resposta.ok) {
            return { ok: false, motivo: 'Não foi possível consultar a Receita Federal agora. Tente novamente em instantes.' };
        }
 
        const dados = await resposta.json();
 
        // 2 = ATIVA | 1 = NULA | 3 = SUSPENSA | 4 = INAPTA | 8 = BAIXADA
        if (Number(dados.situacao_cadastral) !== 2) {
            const situacao = dados.descricao_situacao_cadastral || 'irregular';
            return { ok: false, motivo: `Este CNPJ está com situação "${situacao}" na Receita Federal. Só é possível cadastrar empresas ativas.` };
        }
 
        return { ok: true, dados };
    } catch (erro) {
        const motivo = erro.name === 'AbortError'
            ? 'A consulta à Receita Federal demorou demais. Tente novamente.'
            : 'Não foi possível consultar a Receita Federal. Verifique sua conexão e tente de novo.';
        return { ok: false, motivo };
    } finally {
        clearTimeout(limite);
    }
}
 
// Mensagens de erro do cadastro
function mostrarErroCadastro(texto, campo) {
    if (!msgErroCadastro) return;
 
    msgErroCadastro.textContent = texto;
    msgErroCadastro.hidden = false;
 
    if (campo) {
        campo.classList.add('invalido');
        campo.focus();
    }
}
 
function limparErroCadastro() {
    if (msgErroCadastro) msgErroCadastro.hidden = true;
 
    document.querySelectorAll('#formCadastro .invalido').forEach((campo) => {
        campo.classList.remove('invalido');
    });
}
 
// Envio demonstrativo do cadastro (valida, consulta o CNPJ e mostra o aviso padrão)
const formCadastro = document.querySelector('#formCadastro');
let consultandoCnpj = false;
 
if (formCadastro) {
    formCadastro.addEventListener('input', limparErroCadastro);
 
    formCadastro.addEventListener('submit', async (event) => {
        event.preventDefault();
        if (consultandoCnpj) return; // evita cliques repetidos
        limparErroCadastro();
 
        const tipoSelecionado = document.querySelector('input[name="tipoConta"]:checked');
 
        if (!tipoSelecionado) {
            mostrarErroCadastro('Escolha o tipo de conta: Cliente, Profissional ou Empresa.');
            return;
        }
 
        if (!formCadastro.checkValidity()) {
            formCadastro.reportValidity();
            return;
        }
 
        const senha = document.querySelector('#inputSenha');
        const confirmar = document.querySelector('#inputConfSenha');
 
        if (senha && confirmar && senha.value !== confirmar.value) {
            mostrarErroCadastro('As senhas não são iguais.', confirmar);
            return;
        }
 
        if (tipoSelecionado.value === 'empresa' && campoCnpj) {
            // 1º: confere os dígitos (rápido, sem internet)
            if (!cnpjValido(campoCnpj.value)) {
                mostrarErroCadastro('CNPJ inválido. Confira os números e tente de novo.', campoCnpj);
                return;
            }
 
            // 2º: confere na Receita Federal
            const botaoEnviar = formCadastro.querySelector('[type="submit"]');
            const textoOriginal = botaoEnviar ? botaoEnviar.textContent : '';
 
            consultandoCnpj = true;
            if (botaoEnviar) {
                botaoEnviar.disabled = true;
                botaoEnviar.textContent = 'Verificando CNPJ...';
            }
 
            const resultado = await consultarCnpjReceita(campoCnpj.value);
 
            consultandoCnpj = false;
            if (botaoEnviar) {
                botaoEnviar.disabled = false;
                botaoEnviar.textContent = textoOriginal;
            }
 
            if (!resultado.ok) {
                mostrarErroCadastro(resultado.motivo, campoCnpj);
                return;
            }
 
            // Dados oficiais da empresa (úteis para o back-end no futuro)
            console.log('Empresa verificada:', resultado.dados.razao_social, resultado.dados.nome_fantasia);
        }
 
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
 
/*================================================
                    CHAT
================================================*/
document.addEventListener("DOMContentLoaded", () => {
    // Só roda na página do chat (nas outras páginas não existe .chat-container)
    if (!document.querySelector(".chat-container")) return;
 
    const URL_PAGINA_PERFIL = "perfil.html";
    // v5: muda a chave para as conversas de exemplo novas aparecerem (o localStorage antigo seria reaproveitado)
    const CHAVE_HISTORICOS = "temQuemFaz_chats_por_id_v6";
    const CHAVE_CONFIGS = "temQuemFaz_config_chat_v4";
    const CHAVE_PERFIL_SELECIONADO = "temQuemFaz_profissional_selecionado";
 
    const listaContatosEl = document.querySelector(".lista-contatos");
    const inputBusca = document.getElementById("busca-ctt");
    const formChat = document.getElementById("form-chat");
    const campoMsg = document.getElementById("campo-msg");
    const inputAnexo = document.getElementById("anexo-chat");
    const areaMensagens = document.getElementById("mensagens-chat");
 
    const previaMidiaChat = document.getElementById("previa-midia-chat");
    const btnFecharPrevia = document.getElementById("btn-fechar-previa");
    const conteudoPreviaMidia = document.getElementById("conteudo-previa-midia");
    const legendaPreviaMidia = document.getElementById("legenda-previa-midia");
 
    const modalVisualizador = document.getElementById("modal-visualizador");
    const backdropVisualizador = document.getElementById("backdrop-visualizador");
    const btnFecharVis = document.getElementById("btn-fechar-vis");
    const btnImprimirDoc = document.getElementById("btn-imprimir-doc");
    const tituloVisualizador = document.getElementById("titulo-visualizador");
    const corpoVisualizador = document.getElementById("corpo-visualizador");
 
    const btnAdcCtt = document.getElementById("btn-adc-ctt");
    const painelAdcContato = document.getElementById("painel-adc-contato");
    const btnFecharAdc = document.getElementById("btn-fechar-adc");
    const formAdcContato = document.getElementById("form-adc-contato");
    const inputIdPerfil = document.getElementById("input-id-perfil");
    const msgFeedbackAdc = document.getElementById("msg-feedback-adc");
 
    const topoChat = document.querySelector(".topo-chat");
    const topoFoto = document.getElementById("topo-foto");
    const topoNome = document.getElementById("topo-nome");
    const topoProf = document.getElementById("topo-prof");
    const topoStatus = document.getElementById("topo-status");
 
    const btnConfig = document.getElementById("btn-config-chat");
    const painelConfig = document.getElementById("painel-config-chat");
    const cfgConfirmarApagar = document.getElementById("cfg-confirmar-apagar");
    const cfgEnterEnvia = document.getElementById("cfg-enter-envia");
    const cfgAvisoServico = document.getElementById("cfg-aviso-servico");
 
    const radioConversa = document.getElementById("ver-conversa");
    const radioContatos = document.getElementById("ver-contatos");
    const btnVoltar = document.getElementById("btn-voltar-contatos");
 
    const DIRETORIO_PERFIS = {
        "PRF-001": { nome: "Fernanda Zappolino", profissao: "Pintura Residencial", localizacao: "São Paulo, SP", foto: "imgchat/foto de perfil.svg", isOnline: true },
        "PRF-002": { nome: "Carlos Mendes", profissao: "Encanação Residencial", localizacao: "São Paulo, SP", foto: "imgchat/foto de perfil(1).svg", isOnline: false },
        "PRF-003": { nome: "Vânia Costa", profissao: "Encanação Residencial", localizacao: "São Paulo, SP", foto: "imgchat/foto de perfil(2).svg", isOnline: false },
        "PRF-004": { nome: "Ricardo Silva", profissao: "Elétrica Residencial", localizacao: "São Paulo, SP", foto: "imgchat/foto de perfil(3).svg", isOnline: true },
        "PRF-005": { nome: "Patrícia Oliveira", profissao: "Organização de Interiores", localizacao: "São Paulo, SP", foto: "imgchat/foto de perfil(4).svg", isOnline: true },
        "PRF-006": { nome: "Roberto Almeida", profissao: "Marceneiro", localizacao: "São Paulo, SP", foto: "imgchat/foto de perfil(5).svg", isOnline: false },
        "PRF-007": { nome: "Camila Rodrigues", profissao: "Automação Residencial", localizacao: "São Paulo, SP", foto: "imgchat/foto de perfil(6).svg", isOnline: true },
        "PRF-008": { nome: "Isabela Dias", profissao: "Manutenção Preventiva", localizacao: "São Paulo, SP", foto: "imgchat/foto de perfil(7).svg", isOnline: false }
    };
 
    // Escapa texto antes de colocar em innerHTML (evita injeção de HTML vinda do localStorage)
    function esc(valor) {
        return String(valor ?? "").replace(/[&<>"']/g, (c) => ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        }[c]));
    }
 
    function lerJSON(chave, padrao) {
        try {
            const raw = localStorage.getItem(chave);
            return raw ? JSON.parse(raw) : padrao;
        } catch {
            return padrao;
        }
    }
 
    function gravarJSON(chave, valor) {
        try {
            localStorage.setItem(chave, JSON.stringify(valor));
        } catch (err) {
            console.warn("Erro ao salvar no localStorage:", err);
        }
    }
 
    let configs = {
        confirmarApagar: true,
        enterEnvia: true,
        avisoServico: true,
        ...lerJSON(CHAVE_CONFIGS, {})
    };
 
    let historicos = lerJSON(CHAVE_HISTORICOS, {});
    let contatoAtual = null;
    let alvoContextoId = null;
    let midiaPendente = null;
 
    const menuPerfil = document.createElement("div");
    menuPerfil.className = "menu-contexto-chat";
    menuPerfil.hidden = true;
    menuPerfil.innerHTML = `<button type="button" class="acao-menu-chat" id="acao-ver-perfil">Ver perfil</button>`;
    document.body.appendChild(menuPerfil);
 
    const menuConversa = document.createElement("div");
    menuConversa.className = "menu-contexto-chat";
    menuConversa.hidden = true;
    menuConversa.innerHTML = `
        <button type="button" class="acao-menu-chat perigo" id="acao-apagar-conversa">Apagar conversa</button>
        <button type="button" class="acao-menu-chat perigo" id="acao-apagar-contato">Apagar contato</button>
    `;
    document.body.appendChild(menuConversa);
 
    function fecharMenus() {
        menuPerfil.hidden = true;
        menuConversa.hidden = true;
    }
 
    function abrirMenuEm(menu, x, y) {
        fecharMenus();
        menu.hidden = false;
        const maxX = window.innerWidth - (menu.offsetWidth || 170) - 10;
        const maxY = window.innerHeight - (menu.offsetHeight || 70) - 10;
        menu.style.left = `${Math.max(10, Math.min(x, maxX))}px`;
        menu.style.top = `${Math.max(10, Math.min(y, maxY))}px`;
    }
 
    function abrirImagemAmpliada(src, alt = "Imagem ampliada") {
        if (!modalVisualizador || !corpoVisualizador) return;
        if (btnImprimirDoc) btnImprimirDoc.hidden = true;
        if (tituloVisualizador) tituloVisualizador.textContent = alt;
        corpoVisualizador.innerHTML = `<img src="${esc(src)}" alt="${esc(alt)}" class="imagem-ampliada-full">`;
        modalVisualizador.hidden = false;
    }
 
    function abrirDocumentoOrcamento(doc, profissionalNome) {
        if (!modalVisualizador || !corpoVisualizador || !doc) return;
        if (btnImprimirDoc) btnImprimirDoc.hidden = false;
        if (tituloVisualizador) tituloVisualizador.textContent = `Documento de Solicitação — ${profissionalNome || "Profissional"}`;
 
        const linhasCampos = Array.isArray(doc.campos)
            ? doc.campos.map((c) => `<p><strong>${esc(c.rotulo)}:</strong> ${esc(c.valor)}</p>`).join("")
            : "";
 
        const midiasHtml = Array.isArray(doc.midias) && doc.midias.length
            ? `<div class="galeria-doc-midias">${doc.midias
                  .map((m) =>
                      (m.tipo || "").startsWith("video/")
                          ? `<video src="${esc(m.dataUrl)}" controls></video>`
                          : `<img src="${esc(m.dataUrl)}" alt="${esc(m.nome || "Foto do serviço")}" class="img-doc-ampliavel">`
                  )
                  .join("")}</div>`
            : "";
 
        corpoVisualizador.innerHTML = `
            <div class="documento-orcamento-folha">
                <h4>Solicitação de Serviço e Orçamento (${esc(doc.idDoc || "DOC")})</h4>
                <p><strong>Data prevista do serviço:</strong> ${esc(doc.dataServico || "-")}</p>
                <p><strong>Horário:</strong> ${esc(doc.horarioServico || "-")}</p>
                ${linhasCampos}
                ${midiasHtml}
            </div>
        `;
 
        corpoVisualizador.querySelectorAll(".img-doc-ampliavel").forEach((img) => {
            img.addEventListener("click", () => abrirImagemAmpliada(img.src, img.alt));
        });
 
        modalVisualizador.hidden = false;
    }
 
    function fecharVisualizador() {
        if (modalVisualizador) modalVisualizador.hidden = true;
        if (corpoVisualizador) corpoVisualizador.innerHTML = "";
        if (btnImprimirDoc) btnImprimirDoc.hidden = true;
    }
 
    btnFecharVis?.addEventListener("click", fecharVisualizador);
    backdropVisualizador?.addEventListener("click", fecharVisualizador);
    btnImprimirDoc?.addEventListener("click", () => window.print());
 
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") {
            fecharVisualizador();
            fecharMenus();
        }
    });
 
    function limparPreviaMidia() {
        midiaPendente = null;
        if (inputAnexo) inputAnexo.value = "";
        if (conteudoPreviaMidia) conteudoPreviaMidia.innerHTML = "";
        if (legendaPreviaMidia) legendaPreviaMidia.textContent = "";
        if (previaMidiaChat) previaMidiaChat.hidden = true;
    }
 
    btnFecharPrevia?.addEventListener("click", limparPreviaMidia);
 
    inputAnexo?.addEventListener("change", () => {
        const arquivo = inputAnexo.files?.[0];
        if (!arquivo) {
            limparPreviaMidia();
            return;
        }
 
        const reader = new FileReader();
        reader.onload = () => {
            midiaPendente = {
                mimeType: arquivo.type,
                nomeArquivo: arquivo.name,
                dataUrl: reader.result
            };
 
            if (conteudoPreviaMidia && previaMidiaChat && legendaPreviaMidia) {
                conteudoPreviaMidia.innerHTML = "";
                if ((arquivo.type || "").startsWith("video/")) {
                    const vid = document.createElement("video");
                    vid.src = reader.result;
                    vid.controls = true;
                    conteudoPreviaMidia.appendChild(vid);
                } else {
                    const img = document.createElement("img");
                    img.src = reader.result;
                    img.alt = arquivo.name;
                    conteudoPreviaMidia.appendChild(img);
                }
                legendaPreviaMidia.textContent = `${arquivo.name} — clique em enviar ou aperte Enter`;
                previaMidiaChat.hidden = false;
            }
        };
        reader.readAsDataURL(arquivo);
    });
 
    function chaveDia(ts) {
        const d = new Date(ts);
        return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
    }
 
    function rotuloData(ts) {
        const alvo = new Date(ts);
        const hoje = new Date();
        const ontem = new Date();
        ontem.setDate(hoje.getDate() - 1);
 
        if (chaveDia(alvo.getTime()) === chaveDia(hoje.getTime())) return "Hoje";
        if (chaveDia(alvo.getTime()) === chaveDia(ontem.getTime())) return "Ontem";
 
        return alvo.toLocaleDateString("pt-BR");
    }
 
    function rolarFim() {
        if (areaMensagens) {
            areaMensagens.scrollTop = areaMensagens.scrollHeight;
        }
    }
 
    function obterHistorico(contato) {
        if (!historicos[contato.id]) {
            if (contato.ehPrimeiro) {
                // Conversa de exemplo igual ao design
                const ontem = Date.now() - 24 * 60 * 60 * 1000;
                historicos[contato.id] = [
                    { tipo: "enviada", texto: "Olá! Gostaria de saber se você pode fazer a pintura de um apartamento de 2 quartos.", timestamp: ontem },
                    { tipo: "recebida", foto: contato.foto, nome: contato.nome, texto: "Olá! Sim, consigo. Posso analisar as fotos e passar uma estimativa.", timestamp: ontem + 60000 },
                    { tipo: "enviada", texto: "Perfeito. Vou enviar algumas fotos do ambiente.", timestamp: ontem + 120000 },
                    { tipo: "orcamento", documento: null, timestamp: ontem + 180000 }
                ];
            } else {
                historicos[contato.id] = [];
            }
            gravarJSON(CHAVE_HISTORICOS, historicos);
        }
        return historicos[contato.id];
    }
 
    function renderizarConversa() {
        if (!areaMensagens || !contatoAtual) return;
 
        const msgs = obterHistorico(contatoAtual).filter(
            (m) => !(m.tipo === "orcamento" && !configs.avisoServico)
        );
 
        areaMensagens.innerHTML = "";
 
        if (msgs.length === 0) {
            const vazio = document.createElement("div");
            vazio.className = "marcador-data";
            vazio.textContent = "Nenhuma mensagem nesta conversa";
            areaMensagens.appendChild(vazio);
            rolarFim();
            return;
        }
 
        let diaAnterior = "";
        msgs.forEach((m) => {
            const ts = m.timestamp || Date.now();
            const diaAtual = chaveDia(ts);
            if (diaAtual !== diaAnterior) {
                const tagData = document.createElement("div");
                tagData.className = "marcador-data";
                tagData.textContent = rotuloData(ts);
                areaMensagens.appendChild(tagData);
                diaAnterior = diaAtual;
            }
 
            if (m.tipo === "enviada" && m.texto) {
                const div = document.createElement("div");
                div.className = "mensagem-enviada";
                div.textContent = m.texto;
                areaMensagens.appendChild(div);
            } else if (m.tipo === "recebida" && m.texto) {
                if (m.foto) {
                    const wrapImg = document.createElement("div");
                    wrapImg.className = "img-mensagem-recebida";
                    const img = document.createElement("img");
                    img.src = m.foto;
                    img.alt = m.nome || contatoAtual.nome;
                    img.addEventListener("click", () => abrirImagemAmpliada(img.src, img.alt));
                    wrapImg.appendChild(img);
                    areaMensagens.appendChild(wrapImg);
                }
                const div = document.createElement("div");
                div.className = "mensagem-recebida";
                div.textContent = m.texto;
                areaMensagens.appendChild(div);
            } else if (m.tipo === "midia" && m.dataUrl) {
                const div = document.createElement("div");
                div.className = "mensagem-enviada mensagem-midia";
                if ((m.mimeType || "").startsWith("video/")) {
                    const vid = document.createElement("video");
                    vid.src = m.dataUrl;
                    vid.controls = true;
                    vid.className = "anexo-video-chat";
                    vid.onloadedmetadata = rolarFim;
                    div.appendChild(vid);
                } else {
                    const img = document.createElement("img");
                    img.src = m.dataUrl;
                    img.alt = m.nomeArquivo || "Foto enviada";
                    img.className = "anexo-imagem-chat";
                    img.onload = rolarFim;
                    img.addEventListener("click", () => abrirImagemAmpliada(img.src, img.alt));
                    div.appendChild(img);
                }
                areaMensagens.appendChild(div);
            } else if (m.tipo === "orcamento") {
                const div = document.createElement("div");
                div.className = "status-orcamento" + (m.documento ? " clicavel-documento" : "");
                div.innerHTML = m.documento
                    ? `
                    <div style="display:flex;align-items:center;gap:8px;">
                        <i class="fa-solid fa-file-lines" aria-hidden="true"></i>
                        <p>Solicitação de orçamento enviada.</p>
                    </div>
                    <span class="subtexto-documento">Clique para visualizar documento / PDF</span>
                `
                    : `<i class="fa-solid fa-file-lines" aria-hidden="true"></i><p>Solicitação de orçamento enviada.</p>`;
                if (m.documento) {
                    div.title = "Clique para abrir o documento da solicitação";
                    div.addEventListener("click", () => abrirDocumentoOrcamento(m.documento, contatoAtual.nome));
                }
                areaMensagens.appendChild(div);
            }
        });
 
        rolarFim();
    }
 
    function lerDadosCard(li, idx) {
        const idPerfil = (li.dataset.idPerfil || `PRF-${String(idx + 1).padStart(3, "0")}`).toUpperCase();
        const nome = li.querySelector(".nome-contato")?.textContent.trim() || `Profissional ${idx + 1}`;
 
        // Pega só a profissão, sem o trecho da localização
        const profEl = li.querySelector(".prof-contato");
        let profTexto = "Prestação de Serviço";
        if (profEl) {
            const clone = profEl.cloneNode(true);
            clone.querySelector(".localizacao-ctt")?.remove();
            profTexto = clone.textContent.trim() || profTexto;
        }
 
        const img = li.querySelector("img");
        const isOnline = Boolean(li.querySelector(".status-online"));
 
        return {
            id: li.dataset.contatoId || `${idPerfil}-${idx}`,
            idPerfil,
            nome,
            profissao: profTexto,
            localizacao: "São Paulo, SP",
            foto: img ? img.src : "imgchat/foto de perfil.svg",
            alt: img ? img.alt : `Foto de ${nome}`,
            isOnline,
            ehPrimeiro: idx === 0 && !li.dataset.extra
        };
    }
 
    function selecionarCard(li, abrirConversa = true) {
        const todosCards = Array.from(listaContatosEl?.querySelectorAll(".card-contato") || []);
        const idx = todosCards.indexOf(li);
        if (idx === -1) return;
 
        todosCards.forEach((c) => c.classList.remove("ativo"));
        li.classList.add("ativo");
 
        contatoAtual = lerDadosCard(li, idx);
 
        if (topoNome) topoNome.textContent = contatoAtual.nome;
        if (topoProf) {
            topoProf.innerHTML = `${esc(contatoAtual.profissao)} <span class="localizacao-ctt"><i class="fa-solid fa-location-dot" aria-hidden="true"></i> ${esc(contatoAtual.localizacao)}</span>`;
        }
        if (topoFoto) {
            topoFoto.src = contatoAtual.foto;
            topoFoto.alt = contatoAtual.alt;
        }
        if (topoStatus) {
            topoStatus.className = contatoAtual.isOnline ? "status-online-section" : "status-offline-section";
            topoStatus.innerHTML = `<i class="fa-solid fa-circle" aria-hidden="true"></i> ${contatoAtual.isOnline ? "Online" : "Offline"}`;
        }
 
        renderizarConversa();
 
        if (abrirConversa && radioConversa) {
            radioConversa.checked = true;
        }
    }
 
    function configurarEventosCard(li) {
        if (li.dataset.pronto === "1") return;
        li.dataset.pronto = "1";
 
        const label = li.querySelector(".label-contato");
        if (label) {
            label.setAttribute("tabindex", "0");
            label.addEventListener("click", (e) => {
                e.preventDefault();
                selecionarCard(li, true);
            });
            label.addEventListener("keydown", (e) => {
                if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    selecionarCard(li, true);
                }
            });
        }
 
        li.addEventListener("contextmenu", (e) => {
            e.preventDefault();
            selecionarCard(li, false);
            alvoContextoId = contatoAtual?.id || null;
            abrirMenuEm(menuConversa, e.clientX, e.clientY);
        });
    }
 
    const cardsIniciais = Array.from(listaContatosEl?.querySelectorAll(".card-contato") || []);
    cardsIniciais.forEach((li, idx) => {
        li.dataset.contatoId = `ctt-${idx}`;
        configurarEventosCard(li);
    });
 
    if (cardsIniciais[0]) {
        selecionarCard(cardsIniciais[0], false);
    }
 
    if (inputBusca) {
        inputBusca.addEventListener("input", () => {
            const termo = inputBusca.value.trim().toLowerCase();
            const cards = Array.from(listaContatosEl?.querySelectorAll(".card-contato") || []);
            cards.forEach((li) => {
                if (li.dataset.oculto === "1") {
                    li.style.display = "none";
                    return;
                }
                const texto = li.textContent.toLowerCase();
                const idP = (li.dataset.idPerfil || "").toLowerCase();
                li.style.display = !termo || texto.includes(termo) || idP.includes(termo) ? "" : "none";
            });
        });
    }
 
    if (btnAdcCtt && painelAdcContato) {
        btnAdcCtt.addEventListener("click", (e) => {
            e.stopPropagation();
            fecharMenus();
            if (msgFeedbackAdc) msgFeedbackAdc.textContent = "";
            painelAdcContato.hidden = !painelAdcContato.hidden;
            if (!painelAdcContato.hidden && inputIdPerfil) {
                inputIdPerfil.focus();
            }
        });
    }
 
    btnFecharAdc?.addEventListener("click", () => {
        if (painelAdcContato) painelAdcContato.hidden = true;
        if (msgFeedbackAdc) msgFeedbackAdc.textContent = "";
    });
 
    formAdcContato?.addEventListener("submit", (e) => {
        e.preventDefault();
 
        // Versão demonstrativa: não adiciona contato, só mostra o aviso padrão
        if (msgFeedbackAdc) msgFeedbackAdc.textContent = "";
        mostrarAviso();
        return;
 
        // (o código abaixo fica guardado para quando houver back-end)
        const idDigitado = (inputIdPerfil?.value || "").trim().toUpperCase();
        if (!idDigitado || !listaContatosEl) return;
 
        const dirSistema = lerJSON("temQuemFaz_perfis_sistema", {});
        const dir = { ...DIRETORIO_PERFIS, ...(dirSistema && typeof dirSistema === "object" ? dirSistema : {}) };
        const info = dir[idDigitado];
 
        if (!info) {
            if (msgFeedbackAdc) {
                msgFeedbackAdc.textContent = "ID não encontrado (ex.: PRF-002 até PRF-008).";
            }
            return;
        }
 
        // Evita contato duplicado: se já existe na lista, só avisa (ou reexibe se foi apagado)
        const existente = Array.from(listaContatosEl.querySelectorAll(".card-contato")).find(
            (c) => (c.dataset.idPerfil || "").toUpperCase() === idDigitado
        );
        if (existente) {
            if (existente.dataset.oculto === "1") {
                delete existente.dataset.oculto;
                existente.style.display = "";
                if (inputIdPerfil) inputIdPerfil.value = "";
                if (painelAdcContato) painelAdcContato.hidden = true;
                if (msgFeedbackAdc) msgFeedbackAdc.textContent = "";
                selecionarCard(existente, true);
            } else if (msgFeedbackAdc) {
                msgFeedbackAdc.textContent = "Esse contato já está na sua lista.";
            }
            return;
        }
 
        if (msgFeedbackAdc) msgFeedbackAdc.textContent = "";
 
        const li = document.createElement("li");
        li.className = "card-contato";
        li.dataset.idPerfil = idDigitado;
        li.dataset.contatoId = `${idDigitado}-${Date.now()}`;
        li.dataset.extra = "1";
 
        const clsStatus = info.isOnline ? "status-online" : "status-offline";
        const txtStatus = info.isOnline ? "Online" : "Offline";
 
        li.innerHTML = `
            <label for="ver-conversa" class="label-contato" tabindex="0">
                <img src="${esc(info.foto || "imgchat/foto de perfil.svg")}" alt="Foto de ${esc(info.nome)}">
                <div class="info-contato">
                    <h3 class="nome-contato">${esc(info.nome)}</h3>
                    <p class="prof-contato">${esc(info.profissao || "Prestação de Serviço")} <span class="localizacao-ctt"><i
                                class="fa-solid fa-location-dot" aria-hidden="true"></i> ${esc(info.localizacao || "São Paulo, SP")}</span></p>
                </div>
                <span class="${clsStatus}"><i class="fa-solid fa-circle" aria-hidden="true"></i> ${txtStatus}</span>
            </label>
        `;
 
        listaContatosEl.appendChild(li);
        configurarEventosCard(li);
 
        if (inputIdPerfil) inputIdPerfil.value = "";
        if (painelAdcContato) painelAdcContato.hidden = true;
 
        selecionarCard(li, true);
    });
 
    if (topoFoto) {
        topoFoto.style.cursor = "pointer";
        topoFoto.addEventListener("click", (e) => {
            e.stopPropagation();
            const r = topoFoto.getBoundingClientRect();
            abrirMenuEm(menuPerfil, e.clientX || r.left, e.clientY || r.bottom);
        });
        topoFoto.addEventListener("contextmenu", (e) => {
            e.preventDefault();
            e.stopPropagation();
            abrirMenuEm(menuPerfil, e.clientX, e.clientY);
        });
    }
 
    document.getElementById("acao-ver-perfil")?.addEventListener("click", () => {
        fecharMenus();
        if (contatoAtual) {
            gravarJSON(CHAVE_PERFIL_SELECIONADO, contatoAtual);
        }
        window.location.href = URL_PAGINA_PERFIL;
    });
 
    areaMensagens?.addEventListener("contextmenu", (e) => {
        e.preventDefault();
        alvoContextoId = contatoAtual?.id || null;
        abrirMenuEm(menuConversa, e.clientX, e.clientY);
    });
 
    topoChat?.addEventListener("contextmenu", (e) => {
        if (e.target === topoFoto || topoFoto?.contains(e.target)) return;
        e.preventDefault();
        alvoContextoId = contatoAtual?.id || null;
        abrirMenuEm(menuConversa, e.clientX, e.clientY);
    });
 
    document.getElementById("acao-apagar-conversa")?.addEventListener("click", () => {
        fecharMenus();
        const idAlvo = alvoContextoId || contatoAtual?.id;
        if (!idAlvo) return;
 
        if (configs.confirmarApagar && !window.confirm("Deseja realmente apagar esta conversa?")) {
            return;
        }
 
        historicos[idAlvo] = [];
        gravarJSON(CHAVE_HISTORICOS, historicos);
        if (contatoAtual?.id === idAlvo) {
            renderizarConversa();
        }
    });
 
    document.getElementById("acao-apagar-contato")?.addEventListener("click", () => {
        fecharMenus();
        const idAlvo = alvoContextoId || contatoAtual?.id;
        if (!idAlvo || !listaContatosEl) return;
 
        if (configs.confirmarApagar && !window.confirm("Deseja realmente apagar este contato?")) {
            return;
        }
 
        delete historicos[idAlvo];
        gravarJSON(CHAVE_HISTORICOS, historicos);
 
        const cardAlvo = listaContatosEl.querySelector(`.card-contato[data-contato-id="${idAlvo}"]`);
        if (cardAlvo) {
            if (cardAlvo.dataset.extra === "1") {
                cardAlvo.remove();
            } else {
                cardAlvo.dataset.oculto = "1";
                cardAlvo.style.display = "none";
            }
        }
 
        const proximoVisivel = Array.from(listaContatosEl.querySelectorAll(".card-contato")).find(
            (c) => c.dataset.oculto !== "1" && c.style.display !== "none"
        );
 
        if (proximoVisivel) {
            selecionarCard(proximoVisivel, false);
        } else {
            contatoAtual = null;
            if (topoNome) topoNome.textContent = "Sem contatos";
            if (topoProf) topoProf.textContent = "";
            if (areaMensagens) areaMensagens.innerHTML = "";
        }
    });
 
    document.addEventListener("click", (e) => {
        if (!menuPerfil.contains(e.target) && e.target !== topoFoto) menuPerfil.hidden = true;
        if (!menuConversa.contains(e.target)) menuConversa.hidden = true;
        if (painelConfig && !painelConfig.hidden && !painelConfig.contains(e.target) && e.target !== btnConfig && !btnConfig?.contains(e.target)) {
            painelConfig.hidden = true;
        }
    });
 
    if (cfgConfirmarApagar) cfgConfirmarApagar.checked = Boolean(configs.confirmarApagar);
    if (cfgEnterEnvia) cfgEnterEnvia.checked = Boolean(configs.enterEnvia);
    if (cfgAvisoServico) cfgAvisoServico.checked = Boolean(configs.avisoServico);
 
    btnConfig?.addEventListener("click", (e) => {
        e.stopPropagation();
        fecharMenus();
        if (painelConfig) painelConfig.hidden = !painelConfig.hidden;
    });
 
    cfgConfirmarApagar?.addEventListener("change", () => {
        configs.confirmarApagar = cfgConfirmarApagar.checked;
        gravarJSON(CHAVE_CONFIGS, configs);
    });
 
    cfgEnterEnvia?.addEventListener("change", () => {
        configs.enterEnvia = cfgEnterEnvia.checked;
        gravarJSON(CHAVE_CONFIGS, configs);
    });
 
    cfgAvisoServico?.addEventListener("change", () => {
        configs.avisoServico = cfgAvisoServico.checked;
        gravarJSON(CHAVE_CONFIGS, configs);
        renderizarConversa();
    });
 
    function enviarMensagem() {
        // Versão demonstrativa: não envia nada, só mostra o aviso padrão
        mostrarAviso();
        return;
 
        // (o código abaixo fica guardado para quando houver back-end)
        if (!contatoAtual || !campoMsg || !areaMensagens) return;
 
        const texto = campoMsg.value.trim();
        if (!texto && !midiaPendente) return;
 
        const lista = obterHistorico(contatoAtual);
        const agora = Date.now();
 
        if (texto) {
            lista.push({
                tipo: "enviada",
                texto,
                timestamp: agora
            });
            campoMsg.value = "";
        }
 
        if (midiaPendente) {
            lista.push({
                tipo: "midia",
                mimeType: midiaPendente.mimeType,
                nomeArquivo: midiaPendente.nomeArquivo,
                dataUrl: midiaPendente.dataUrl,
                timestamp: Date.now()
            });
            limparPreviaMidia();
        }
 
        gravarJSON(CHAVE_HISTORICOS, historicos);
        renderizarConversa();
    }
 
    formChat?.addEventListener("submit", (e) => {
        e.preventDefault();
        enviarMensagem();
    });
 
    // Campo é de linha única, então Enter nunca insere quebra de linha.
    // Com "Enter envia" desligado, só envia pelo botão, com Ctrl+Enter ou quando há anexo.
    campoMsg?.addEventListener("keydown", (e) => {
        if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            if (configs.enterEnvia || midiaPendente || e.ctrlKey) {
                enviarMensagem();
            }
        }
    });
 
    if (localStorage.getItem("temQuemFaz_orcamento_enviado") === "true" && contatoAtual) {
        const lista = obterHistorico(contatoAtual);
        const documento = lerJSON("temQuemFaz_orcamento_documento", null);
 
        // troca o aviso de exemplo (sem documento) pelo orçamento real
        const idxExemplo = lista.findIndex((m) => m.tipo === "orcamento" && !m.documento);
        if (idxExemplo >= 0) lista.splice(idxExemplo, 1);
 
        lista.push({
            tipo: "orcamento",
            documento,
            timestamp: Date.now()
        });
 
        gravarJSON(CHAVE_HISTORICOS, historicos);
        renderizarConversa();
 
        localStorage.removeItem("temQuemFaz_orcamento_enviado");
        localStorage.removeItem("temQuemFaz_orcamento_documento");
    }
 
    if (btnVoltar && radioContatos) {
        btnVoltar.setAttribute("tabindex", "0");
        btnVoltar.addEventListener("keydown", (e) => {
            if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                radioContatos.checked = true;
            }
        });
    }
});
 
/*======================================
                ORCAMENTO
======================================*/
 
document.addEventListener("DOMContentLoaded", () => {
    // Só pega o formulário do orçamento. Antes pegava o primeiro <form> de QUALQUER página
    // (login, cadastro, chat...), o que misturava esse código com os outros formulários.
    const formOrcamento =
        document.querySelector(".form-orcamento") ||
        document.querySelector("#form-orcamento") ||
        (nomePagina.includes("orcamento") ? document.querySelector("form") : null);
    if (!formOrcamento) return;
 
    const ANO_MAXIMO = new Date().getFullYear();
    const MAX_ARQUIVOS = 4;
 
    const divErro = document.createElement("div");
    divErro.className = "erro-orcamento-validacao";
    divErro.hidden = true;
    formOrcamento.appendChild(divErro);
 
    const inputsArquivo = Array.from(formOrcamento.querySelectorAll('input[type="file"]'));
    const containerPrevia = document.createElement("div");
    containerPrevia.className = "previa-orcamento-midias";
    containerPrevia.hidden = true;
 
    const alvoInsercaoPrevia =
        inputsArquivo[0]?.closest(".campo-anexo, .upload-area, .linha-dupla, .campo") || formOrcamento;
    alvoInsercaoPrevia.appendChild(containerPrevia);
 
    let midiasPreparadas = [];
 
    function mostrarErro(msg) {
        divErro.textContent = msg;
        divErro.hidden = false;
        divErro.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
 
    function limparErro() {
        divErro.textContent = "";
        divErro.hidden = true;
    }
 
    function lerArquivosAteLimite(arquivos) {
        const selecionados = Array.from(arquivos || [])
            .filter((f) => f.type.startsWith("image/") || f.type.startsWith("video/"))
            .slice(0, MAX_ARQUIVOS);
 
        if (selecionados.length === 0) return Promise.resolve([]);
 
        return Promise.all(
            selecionados.map(
                (file) =>
                    new Promise((resolve) => {
                        const reader = new FileReader();
                        reader.onload = () =>
                            resolve({
                                nome: file.name,
                                tipo: file.type,
                                dataUrl: reader.result
                            });
                        reader.onerror = () => resolve(null);
                        reader.readAsDataURL(file);
                    })
            )
        ).then((lista) => lista.filter(Boolean));
    }
 
    function atualizarPreviaMidias(lista) {
        midiasPreparadas = lista;
        containerPrevia.innerHTML = "";
 
        if (!lista.length) {
            containerPrevia.hidden = true;
            return;
        }
 
        containerPrevia.hidden = false;
        lista.forEach((item) => {
            const box = document.createElement("div");
            box.className = "item-previa-orcamento";
 
            if ((item.tipo || "").startsWith("video/")) {
                const vid = document.createElement("video");
                vid.src = item.dataUrl;
                vid.muted = true;
                vid.playsInline = true;
                box.appendChild(vid);
            } else {
                const img = document.createElement("img");
                img.src = item.dataUrl;
                img.alt = item.nome || "Prévia do anexo";
                box.appendChild(img);
            }
            containerPrevia.appendChild(box);
        });
    }
 
    inputsArquivo.forEach((input) => {
        input.addEventListener("change", async () => {
            limparErro();
            const todos = [];
            inputsArquivo.forEach((inp) => {
                if (inp.files && inp.files.length) {
                    todos.push(...Array.from(inp.files));
                }
            });
            if (todos.length > MAX_ARQUIVOS) {
                mostrarErro(`Você pode anexar no máximo ${MAX_ARQUIVOS} fotos ou vídeos.`);
            }
            const lidos = await lerArquivosAteLimite(todos);
            atualizarPreviaMidias(lidos);
        });
    });
 
    // Enter navega para o próximo campo na ordem visual (cima para baixo, esquerda para direita)
    function obterCamposNavegaveis() {
        const candidatos = Array.from(
            formOrcamento.querySelectorAll('input:not([type="hidden"]):not([type="file"]):not([disabled]), select:not([disabled]), textarea:not([disabled])')
        ).filter((el) => el.offsetParent !== null);
 
        return candidatos.sort((a, b) => {
            const ra = a.getBoundingClientRect();
            const rb = b.getBoundingClientRect();
            const diffY = ra.top - rb.top;
            if (Math.abs(diffY) > 18) return diffY;
            return ra.left - rb.left;
        });
    }
 
    formOrcamento.addEventListener("keydown", (e) => {
        if (e.key !== "Enter") return;
 
        const alvo = e.target;
        if (!alvo || alvo.tagName === "BUTTON" || alvo.type === "submit") return;
 
        // Shift+Enter no textarea continua quebrando linha normalmente
        if (alvo.tagName === "TEXTAREA" && e.shiftKey) return;
 
        // Impede que Enter envie o formulário
        e.preventDefault();
 
        const campos = obterCamposNavegaveis();
        const indiceAtual = campos.indexOf(alvo);
        if (indiceAtual !== -1 && indiceAtual + 1 < campos.length) {
            campos[indiceAtual + 1].focus();
        }
    });
 
    function extrairDataEHorario() {
        const camposData = Array.from(
            formOrcamento.querySelectorAll('input[type="date"], input[type="datetime-local"], input[name*="data"], input[id*="data"]')
        );
        const camposHora = Array.from(
            formOrcamento.querySelectorAll('input[type="time"], select[name*="hora"], select[id*="hora"], input[name*="hora"], input[id*="hora"]')
        );
 
        let dataTexto = "";
        let anoInformado = null;
 
        for (const campo of camposData) {
            const val = (campo.value || "").trim();
            if (!val) continue;
            dataTexto = val;
 
            const matchIso = val.match(/^(\d{4})-/);
            const matchBr = val.match(/\/(\d{4})$/);
            if (matchIso) anoInformado = Number(matchIso[1]);
            else if (matchBr) anoInformado = Number(matchBr[1]);
            break;
        }
 
        let horarioTexto = "";
        for (const campo of camposHora) {
            const val = (campo.value || "").trim();
            if (val) {
                horarioTexto = val;
                break;
            }
        }
 
        return { dataTexto, anoInformado, horarioTexto };
    }
 
    function coletarResumoCampos() {
        const itens = [];
        const campos = Array.from(
            formOrcamento.querySelectorAll('input:not([type="hidden"]):not([type="file"]):not([type="submit"]), select, textarea')
        );
 
        campos.forEach((campo) => {
            const valor = (campo.value || "").trim();
            if (!valor) return;
 
            const rotulo =
                campo.labels?.[0]?.textContent?.replace("*", "").trim() ||
                campo.getAttribute("aria-label") ||
                campo.getAttribute("placeholder") ||
                campo.name ||
                campo.id ||
                "Campo";
 
            itens.push({ rotulo, valor });
        });
 
        return itens;
    }
 
    formOrcamento.addEventListener("submit", async (e) => {
        e.preventDefault();
        limparErro();
 
        // Versão demonstrativa: não envia a solicitação, só mostra o aviso padrão
        mostrarAviso();
        return;
 
        // (o código abaixo fica guardado para quando houver back-end)
        const { dataTexto, anoInformado, horarioTexto } = extrairDataEHorario();
        const camposPreenchidos = coletarResumoCampos();
 
        if (!dataTexto) {
            mostrarErro("Selecione quando você precisa do serviço (data).");
            return;
        }
 
        if (anoInformado !== null && anoInformado > ANO_MAXIMO) {
            mostrarErro(`O ano informado (${anoInformado}) não pode ser maior que ${ANO_MAXIMO}.`);
            return;
        }
 
        if (!horarioTexto) {
            mostrarErro("Selecione ou informe um horário para o serviço.");
            return;
        }
 
        const camposTextoRelevantes = Array.from(
            formOrcamento.querySelectorAll('input[type="text"], textarea, select')
        ).filter((el) => el.offsetParent !== null);
 
        const algumVazio = camposTextoRelevantes.some((el) => !(el.value || "").trim());
        if (algumVazio || camposPreenchidos.length === 0) {
            mostrarErro("Preencha todas as informações da solicitação antes de enviar.");
            return;
        }
 
        if (!midiasPreparadas.length && inputsArquivo.length) {
            const todos = [];
            inputsArquivo.forEach((inp) => {
                if (inp.files && inp.files.length) todos.push(...Array.from(inp.files));
            });
            if (todos.length) {
                midiasPreparadas = await lerArquivosAteLimite(todos);
            }
        }
 
        const documentoOrcamento = {
            idDoc: `DOC-${Date.now()}`,
            criadoEm: new Date().toISOString(),
            dataServico: dataTexto,
            horarioServico: horarioTexto,
            campos: camposPreenchidos,
            midias: midiasPreparadas
        };
 
        // O localStorage tem limite (~5 MB). Fotos/vídeos grandes estouram e antes o envio travava sem avisar.
        try {
            localStorage.setItem("temQuemFaz_orcamento_enviado", "true");
            localStorage.setItem("temQuemFaz_orcamento_documento", JSON.stringify(documentoOrcamento));
        } catch (err) {
            localStorage.removeItem("temQuemFaz_orcamento_enviado");
            localStorage.removeItem("temQuemFaz_orcamento_documento");
            mostrarErro("Os anexos são grandes demais para esta versão demonstrativa. Tente fotos menores ou menos arquivos.");
            return;
        }
 
        window.location.href = "chat.html";
    });
});
 