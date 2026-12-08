/* ==========================================
   CONFIGURAÇÕES GLOBAIS E ROTAS
========================================== */
const ROTAS = {
    CHAT: 'chat.html',
    ORCAMENTO: 'solicitar-orcamento.html',
    PERFIL: 'perfil.html'
};

/* ==========================================
   AUTORES (dados demonstrativos)
========================================== */
window.TQFAutores = (() => {
    const AUTORES = [
        {
            id: 'AUT-001',
            nome: 'Guillherme Andrade',
            usuario: 'guillhermeeletricista223',
            profissao: 'Eletricista Residencial',
            localCard: 'Rio de Janeiro, RJ',
            foto: 'img/perfil-post-eletricista.png',
            verificado: true,
            bio: 'Eletricista residencial e montador de móveis. Há 8 anos cuidando de pequenos e grandes reparos com acabamento caprichado. Envio orçamento no mesmo dia, sem enrolação.',
            estatisticas: { publicacoes: 6, seguidores: 1500, servicos: 24 },
            servicos: ['Montagem de móveis', 'Elétrica residencial', 'Instalação e fixação', 'Pequenos reparos'],
            atendimento: {
                mapa: 'Barra da Tijuca, Rio de Janeiro - RJ',
                cidade: 'Rio de Janeiro, RJ',
                descricao: ['Atende Barra da Tijuca, Recreio dos Bandeirantes e Zona Oeste.', 'Visitas técnicas sem custo em um raio de 15 km.']
            },
            membroDesde: 'Dezembro de 2026'
        },
        {
            id: 'AUT-002',
            nome: 'Carlos Mendes',
            usuario: 'carlos.mendes',
            profissao: 'Encanação Residencial',
            localCard: 'São Paulo, SP',
            foto: '',
            verificado: true,
            bio: 'Encanador residencial. Vazamentos, instalações e reparos hidráulicos com garantia do serviço.',
            estatisticas: { publicacoes: 8, seguidores: 132, servicos: 54 },
            servicos: ['Reparo de vazamentos', 'Instalação de torneiras e chuveiros', 'Desentupimento', "Troca de caixa d'água"],
            atendimento: {
                mapa: 'São Paulo, SP',
                cidade: 'São Paulo, SP',
                descricao: ['Atendimento na zona sul e central.', 'Plantão em emergências.']
            },
            membroDesde: 'junho de 2024'
        },
        {
            id: 'AUT-003',
            nome: 'Andreia',
            usuario: 'andreia',
            profissao: 'Organização de Interiores',
            localCard: 'São Paulo, SP',
            foto: '',
            verificado: false,
            bio: 'Organizo e planejo ambientes para deixar a casa funcional e bonita.',
            estatisticas: { publicacoes: 5, seguidores: 89, servicos: 31 },
            servicos: ['Organização de closets', 'Organização de cozinhas', 'Consultoria de ambientes'],
            atendimento: {
                mapa: 'São Paulo, SP',
                cidade: 'São Paulo, SP',
                descricao: ['Atendimento na capital.', 'Visitas com hora marcada.']
            },
            membroDesde: 'agosto de 2024'
        },
        {
            id: 'AUT-004',
            nome: 'Carla',
            usuario: 'carla',
            profissao: 'Elétrica Residencial',
            localCard: 'São Paulo, SP',
            foto: '',
            verificado: false,
            bio: 'Eletricista residencial. Instalações seguras e dentro das normas.',
            estatisticas: { publicacoes: 6, seguidores: 74, servicos: 40 },
            servicos: ['Troca de tomadas e interruptores', 'Instalação de chuveiro elétrico', 'Quadro de distribuição', 'Iluminação'],
            atendimento: {
                mapa: 'São Paulo, SP',
                cidade: 'São Paulo, SP',
                descricao: ['Atendo a capital e o ABC.', 'Orçamento sem compromisso.']
            },
            membroDesde: 'setembro de 2024'
        },
        {
            id: 'AUT-005',
            nome: 'Marcos',
            usuario: 'marcos',
            profissao: 'Marceneiro',
            localCard: 'São Paulo, SP',
            foto: '',
            verificado: false,
            bio: 'Marceneiro com móveis planejados e reparos sob medida.',
            estatisticas: { publicacoes: 9, seguidores: 156, servicos: 47 },
            servicos: ['Móveis planejados', 'Reforma de móveis', 'Armários e prateleiras', 'Instalação de portas'],
            atendimento: {
                mapa: 'São Paulo, SP',
                cidade: 'São Paulo, SP',
                descricao: ['Atendimento na capital.', 'Projeto e medição na casa do cliente.']
            },
            membroDesde: 'outubro de 2024'
        },
        {
            id: 'AUT-006',
            nome: 'Diego Santos',
            usuario: 'diego.santos',
            profissao: 'Automação Residencial',
            localCard: 'São Paulo, SP',
            foto: '',
            verificado: true,
            bio: 'Automação residencial: iluminação inteligente, câmeras e controle por aplicativo.',
            estatisticas: { publicacoes: 7, seguidores: 201, servicos: 38 },
            servicos: ['Iluminação inteligente', 'Câmeras e alarmes', 'Fechaduras digitais', 'Assistentes de voz'],
            atendimento: {
                mapa: 'São Paulo, SP',
                cidade: 'São Paulo, SP',
                descricao: ['Atendo a capital e a Grande São Paulo.', 'Instalação e configuração.']
            },
            membroDesde: 'janeiro de 2025'
        }
    ];

    const POSTS = {};

    const normalizar = (t) => String(t || '')
        .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
        .toLowerCase().trim();

    const porId = (id) => AUTORES.find((a) => a.id === String(id || '').toUpperCase()) || null;
    const padrao = () => AUTORES[0];

    function autorDoPost(postId, nomeCard) {
        if (postId && POSTS[postId]) return porId(POSTS[postId]);

        const nome = normalizar(nomeCard);
        if (!nome) return null;

        return AUTORES.find((a) => normalizar(a.nome) === nome)
            || AUTORES.find((a) => normalizar(a.nome).split(' ')[0] === nome.split(' ')[0])
            || null;
    }

    const urlPerfil = (id, foto, nome) => {
        const dados = new URLSearchParams({ id });
        if (foto) dados.set('foto', foto);
        if (nome) dados.set('nome', nome);
        return `${ROTAS.PERFIL}?${dados}`;
    };

    return { AUTORES, porId, padrao, autorDoPost, urlPerfil };
})();

/* ==========================================
   AVISO DE VERSÃO DEMONSTRATIVA
========================================== */
const MENSAGEM_PADRAO = 'Esta funcionalidade ainda não está disponível, pois o site está em desenvolvimento.';
let avisoTimer = null;
let avisoElemento = null;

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
            .avisoDemo strong { font-size: 13px; }
            .avisoDemo p { font-size: 12px; }
        }
    `;
    document.head.appendChild(estilo);
}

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

    avisoElemento.querySelector('.btnFecharAviso').addEventListener('click', esconderAviso);
    avisoElemento.addEventListener('click', (event) => event.stopPropagation());

    document.body.appendChild(avisoElemento);
    return avisoElemento;
}

function esconderAviso() {
    if (!avisoElemento) return;
    avisoElemento.classList.remove('visivel');
    clearTimeout(avisoTimer);
}

function mostrarAviso(mensagem = MENSAGEM_PADRAO) {
    const aviso = obterAviso();
    aviso.querySelector('p').textContent = mensagem;
    aviso.classList.add('visivel');

    clearTimeout(avisoTimer);
    avisoTimer = setTimeout(esconderAviso, 4500);
}

(() => {
    const seletoresDemonstrativos = [
        'button[data-requer-login]',
        '.baixarApp',
        '#btnEditarPerfil',
        '.btnGoogle',
        '.lembrarSenha a',
        '.searchMain i',
        '.searchMobilePost i',
        '.inputAside i',
        '.enviar-orca',
        'a[href="#"]'
    ].join(',');

    document.addEventListener('click', (event) => {
        const alvo = event.target.closest(seletoresDemonstrativos);
        if (!alvo) return;
        event.preventDefault();
        mostrarAviso();
    });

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

    const formLogin = document.querySelector('.formLogin');
    if (formLogin) {
        formLogin.addEventListener('submit', (event) => {
            event.preventDefault();
            mostrarAviso();
        });
    }
})();

/* ==========================================
   CADASTRO E LOGIN (SENHA / CNPJ)
========================================== */
(() => {
    const tiposConta = document.querySelectorAll('input[name="tipoConta"]');
    const dadosEmpresa = document.querySelector('#dadosEmpresa');
    const dadosProfissional = document.querySelector('#dadosProfissional');
    const lblEmail = document.querySelector('#lblEmail');
    const msgErroCadastro = document.querySelector('#msgErro');

    function ativarBloco(bloco, ativo) {
        if (!bloco) return;
        bloco.hidden = !ativo;
        bloco.querySelectorAll('input, textarea').forEach((campo) => {
            campo.disabled = !ativo;
        });
    }

    function atualizarCampos() {
        const tipoSelecionado = document.querySelector('input[name="tipoConta"]:checked');
        const tipo = tipoSelecionado ? tipoSelecionado.value : null;

        ativarBloco(dadosEmpresa, tipo === 'empresa');
        ativarBloco(dadosProfissional, tipo === 'profissional');

        if (lblEmail) {
            lblEmail.textContent = tipo === 'empresa' ? 'E-mail da empresa' : 'E-mail';
        }
    }

    tiposConta.forEach((tipo) => tipo.addEventListener('change', atualizarCampos));
    atualizarCampos();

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

    async function consultarCnpjReceita(valor) {
        const cnpj = valor.replace(/\D/g, '');
        const controle = new AbortController();
        const limite = setTimeout(() => controle.abort(), 8000);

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

    const formCadastro = document.querySelector('#formCadastro');
    let consultandoCnpj = false;

    if (formCadastro) {
        formCadastro.addEventListener('input', limparErroCadastro);
        formCadastro.addEventListener('submit', async (event) => {
            event.preventDefault();
            if (consultandoCnpj) return;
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
                if (!cnpjValido(campoCnpj.value)) {
                    mostrarErroCadastro('CNPJ inválido. Confira os números e tente de novo.', campoCnpj);
                    return;
                }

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

                console.log('Empresa verificada:', resultado.dados.razao_social, resultado.dados.nome_fantasia);
            }

            mostrarAviso();
        });
    }

    document.querySelectorAll('.btnVerSenha').forEach((botao) => {
        botao.addEventListener('click', () => {
            const campo = botao.closest('.campoInput')?.querySelector('input');
            const icone = botao.querySelector('i');
            if (!campo || !icone) return;

            const mostrar = campo.type === 'password';
            campo.type = mostrar ? 'text' : 'password';
            botao.setAttribute('aria-pressed', String(mostrar));
            botao.setAttribute('aria-label', mostrar ? 'Ocultar senha' : 'Mostrar senha');
            icone.classList.toggle('fa-eye', !mostrar);
            icone.classList.toggle('fa-eye-slash', mostrar);
        });
    });
})();

/* ==========================================
   NAVEGAÇÃO E MENUS LATERAIS
========================================== */
const nomePagina = window.location.pathname.split('/').pop() || '';

(() => {
    const asideEsquerda = document.querySelector('.asideEsquerda');
    if (asideEsquerda) {
        asideEsquerda.addEventListener('mouseenter', () => asideEsquerda.classList.add('expandida'));
        asideEsquerda.addEventListener('mouseleave', () => asideEsquerda.classList.remove('expandida'));
    }

    function marcarPaginaAtual() {
        document.querySelectorAll('.menuNavegacao .itemMenu').forEach((item) => {
            const link = item.getAttribute('href');
            if (!link) return;
            const paginaLink = link.split('/').pop();
            item.classList.toggle('ativo', paginaLink === nomePagina);
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', marcarPaginaAtual);
    } else {
        marcarPaginaAtual();
    }

    const btnMenuTablet = document.querySelector('#btnMenuTablet');
    const btnFecharMenuTablet = document.querySelector('#btnFecharMenuTablet');
    const sidebarDireita = document.querySelector('.bordaDireita');

    if (btnMenuTablet && btnFecharMenuTablet && sidebarDireita) {
        const abrirSidebarDireita = () => {
            sidebarDireita.classList.add('aberta');
            btnMenuTablet.setAttribute('aria-expanded', 'true');
        };
        const fecharSidebarDireita = () => {
            sidebarDireita.classList.remove('aberta');
            btnMenuTablet.setAttribute('aria-expanded', 'false');
        };

        btnMenuTablet.addEventListener('click', (event) => {
            event.stopPropagation();
            abrirSidebarDireita();
        });
        btnFecharMenuTablet.addEventListener('click', (event) => {
            event.stopPropagation();
            fecharSidebarDireita();
        });
        document.addEventListener('click', (event) => {
            if (!sidebarDireita.contains(event.target) && !btnMenuTablet.contains(event.target)) {
                fecharSidebarDireita();
            }
        });
        document.addEventListener('keydown', (event) => {
            if (event.key === 'Escape') fecharSidebarDireita();
        });
        window.addEventListener('resize', () => {
            if (window.innerWidth > 744) fecharSidebarDireita();
        });
    }
})();

/* ==========================================
   PUBLICAR POST (PRÉ-VISUALIZAÇÃO)
========================================== */
(() => {
    const inputFotos = document.querySelector('#inputFotos');
    const previewFotos = document.querySelector('#previewFotos');
    const cardUpload = document.querySelector('.cardUpload');
    const btnCancelar = document.querySelector('.btnCancelar');
    const btnPublicar = document.querySelector('.btnPublicar');
    const campoDescricao = document.querySelector('#txtDescricao');
    const qtdCarac = document.querySelector('#qtdCarac');

    let arquivosSelecionados = [];

    function atualizarInputFotos() {
        if (!inputFotos) return;
        const transferencia = new DataTransfer();
        arquivosSelecionados.forEach((arquivo) => transferencia.items.add(arquivo));
        inputFotos.files = transferencia.files;
    }

    function mostrarPreviewFotos() {
        if (!previewFotos) return;
        previewFotos.innerHTML = '';

        if (cardUpload) {
            cardUpload.classList.toggle('temFotos', arquivosSelecionados.length > 0);
        }

        arquivosSelecionados.forEach((arquivo, indice) => {
            const container = document.createElement('div');
            container.classList.add('fotoPreview');

            const imagem = document.createElement('img');
            imagem.alt = 'Foto selecionada';

            const leitor = new FileReader();
            leitor.onload = (event) => { imagem.src = event.target.result; };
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

            container.append(imagem, btnRemover);
            previewFotos.appendChild(container);
        });

        if (arquivosSelecionados.length > 0 && arquivosSelecionados.length < 6) {
            const btnAdicionar = document.createElement('button');
            btnAdicionar.type = 'button';
            btnAdicionar.classList.add('addMaisFoto');
            btnAdicionar.innerHTML = '<i class="fa-solid fa-plus" aria-hidden="true"></i><span>Adicionar</span>';
            previewFotos.appendChild(btnAdicionar);
        }
    }

    function adicionarFotos(arquivos) {
        const arquivosValidos = Array.from(arquivos).filter(
            (arquivo) => arquivo.type === 'image/png' || arquivo.type === 'image/jpeg'
        );

        arquivosValidos.forEach((arquivo) => {
            if (arquivosSelecionados.length < 6) {
                arquivosSelecionados.push(arquivo);
            }
        });

        atualizarInputFotos();
        mostrarPreviewFotos();
    }

    if (inputFotos) {
        inputFotos.addEventListener('change', (event) => adicionarFotos(event.target.files));
    }

    if (cardUpload && inputFotos) {
        cardUpload.addEventListener('click', (event) => {
            if (event.target.closest('.btnRemoverFoto')) return;
            if (arquivosSelecionados.length > 0 && !event.target.closest('.addMaisFoto')) return;
            inputFotos.click();
        });

        cardUpload.addEventListener('dragover', (event) => {
            event.preventDefault();
            cardUpload.classList.add('arrastando');
        });
        cardUpload.addEventListener('dragleave', () => cardUpload.classList.remove('arrastando'));
        cardUpload.addEventListener('drop', (event) => {
            event.preventDefault();
            cardUpload.classList.remove('arrastando');
            adicionarFotos(event.dataTransfer.files);
        });
    }

    function atualizarContador() {
        if (!campoDescricao || !qtdCarac) return;
        const limite = campoDescricao.maxLength > 0 ? campoDescricao.maxLength : 500;
        qtdCarac.textContent = `${campoDescricao.value.length}/${limite}`;
    }

    if (campoDescricao) {
        campoDescricao.addEventListener('input', atualizarContador);
        atualizarContador();
    }

    if (btnCancelar) {
        btnCancelar.addEventListener('click', () => {
            arquivosSelecionados = [];
            atualizarInputFotos();
            mostrarPreviewFotos();
            if (campoDescricao) campoDescricao.value = '';
            atualizarContador();
        });
    }

    if (btnPublicar) {
        btnPublicar.addEventListener('click', (event) => {
            event.preventDefault();
            mostrarAviso();
        });
    }
})();

/* ==========================================
   CHAT
========================================== */
document.addEventListener("DOMContentLoaded", () => {
    if (!document.querySelector(".chat-container")) return;

    const CHAVE_HISTORICOS = "temQuemFaz_chats_por_id_v4";
    const CHAVE_CONFIGS = "temQuemFaz_config_chat_v4";
    const CHAVE_PERFIL_SELECIONADO = "temQuemFaz_profissional_selecionado";
    const CHAVE_CONTATOS_EXTRA = "temQuemFaz_contatos_extra_v4";
    const CHAVE_CONTATOS_OCULTOS = "temQuemFaz_contatos_ocultos_v4";
    const CHAVE_PERFIS_SISTEMA = "temQuemFaz_perfis_sistema";

    const listaContatosEl = document.querySelector(".lista-contatos");
    const barraLatContatos = document.querySelector(".barraLat-contatos");
    const areaChatEl = document.querySelector(".area-chat");
    const inputBusca = document.getElementById("busca-ctt");
    const formChat = document.getElementById("form-chat") || document.querySelector(".form-chat");
    const campoMsg = document.getElementById("campo-msg");
    const inputAnexo = document.getElementById("anexo-chat");
    const areaMensagens = document.getElementById("mensagens-chat") || document.querySelector(".mensagens-chat");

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
    const btnConfigLegado = document.getElementById("btn-config-chat");
    const painelConfigLegado = document.getElementById("painel-config-chat");

    const radioConversa = document.getElementById("ver-conversa");
    const radioContatos = document.getElementById("ver-contatos");
    const btnVoltar = document.getElementById("btn-voltar-contatos");

    if (btnConfigLegado) btnConfigLegado.remove();
    if (painelConfigLegado) painelConfigLegado.remove();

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

    function escaparHTML(valor) {
        return String(valor ?? "").replace(/[&<>"']/g, (c) => ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        }[c]));
    }

    function normalizarIdNumerico(valor) {
        const limpo = String(valor ?? "").replace(/\D+/g, "");
        return /^\d{4,}$/.test(limpo) ? limpo : "";
    }

    const DIRETORIO_PERFIS = {
        "PRF-001": { idNumerico: "10000000001", nome: "Fernanda Zappolino", profissao: "Pintura Residencial", localizacao: "São Paulo, SP", foto: "imgchat/foto de perfil.svg", isOnline: true },
        "PRF-002": { idNumerico: "10000000002", nome: "Carlos Mendes", profissao: "Encanação Residencial", localizacao: "São Paulo, SP", foto: "imgchat/foto de perfil(1).svg", isOnline: false },
        "PRF-003": { idNumerico: "10000000003", nome: "Vânia Costa", profissao: "Encanação Residencial", localizacao: "São Paulo, SP", foto: "imgchat/foto de perfil(2).svg", isOnline: false },
        "PRF-004": { idNumerico: "10000000004", nome: "Ricardo Silva", profissao: "Elétrica Residencial", localizacao: "São Paulo, SP", foto: "imgchat/foto de perfil(3).svg", isOnline: true },
        "PRF-005": { idNumerico: "10000000005", nome: "Patrícia Oliveira", profissao: "Organização de Interiores", localizacao: "São Paulo, SP", foto: "imgchat/foto de perfil(4).svg", isOnline: true },
        "PRF-006": { idNumerico: "10000000006", nome: "Roberto Almeida", profissao: "Marceneiro", localizacao: "São Paulo, SP", foto: "imgchat/foto de perfil(5).svg", isOnline: false },
        "PRF-007": { idNumerico: "10000000007", nome: "Camila Rodrigues", profissao: "Automação Residencial", localizacao: "São Paulo, SP", foto: "imgchat/foto de perfil(6).svg", isOnline: true },
        "PRF-008": { idNumerico: "10000000008", nome: "Isabela Dias", profissao: "Manutenção Preventiva", localizacao: "São Paulo, SP", foto: "imgchat/foto de perfil(7).svg", isOnline: false }
    };

    const ORDEM_BASE = ["PRF-001", "PRF-002", "PRF-003", "PRF-004", "PRF-005", "PRF-006", "PRF-007", "PRF-008"];

    function obterDiretorioCompleto() {
        const mapa = {};

        Object.entries(DIRETORIO_PERFIS).forEach(([chave, perfil]) => {
            const idNum = normalizarIdNumerico(perfil.idNumerico || chave);
            const dados = { ...perfil, idPerfil: chave.toUpperCase(), idNumerico: idNum || perfil.idNumerico || "" };
            mapa[chave.toUpperCase()] = dados;
            if (idNum) mapa[idNum] = dados;
        });

        const sistema = lerJSON(CHAVE_PERFIS_SISTEMA, {});
        if (sistema && typeof sistema === "object") {
            const entradas = Array.isArray(sistema) ? sistema.map((v, i) => [String(i), v]) : Object.entries(sistema);
            entradas.forEach(([chave, item]) => {
                if (!item || typeof item !== "object") return;
                const idNum = normalizarIdNumerico(item.idNumerico || item.id || item.codigo || item.userId || item.perfilId || chave);
                const idChave = idNum || String(chave).trim().toUpperCase();
                if (!idChave) return;
                const dados = {
                    idPerfil: idChave,
                    idNumerico: idNum || "",
                    nome: item.nome || item.name || `Usuário ${idChave}`,
                    profissao: item.profissao || item.especialidade || item.servico || "Prestação de Serviço",
                    localizacao: item.localizacao || item.cidade || "São Paulo, SP",
                    foto: item.foto || item.avatar || "imgchat/foto de perfil.svg",
                    isOnline: Boolean(item.isOnline ?? item.online ?? false)
                };
                mapa[idChave] = dados;
                if (idNum) mapa[idNum] = dados;
            });
        }

        return mapa;
    }

    let configs = {
        confirmarApagar: true,
        enterEnvia: true,
        avisoServico: true,
        ...lerJSON(CHAVE_CONFIGS, {})
    };

    let historicos = lerJSON(CHAVE_HISTORICOS, {});
    let contatosExtra = lerJSON(CHAVE_CONTATOS_EXTRA, []);
    let contatosOcultos = lerJSON(CHAVE_CONTATOS_OCULTOS, []);

    let contatoAtual = null;
    let alvoContextoId = null;
    let midiaPendente = null;

    function atualizarBotaoEnviar() {
        const btnEnviar = document.getElementById("btn-enviar-msg");
        if (!btnEnviar) return;
        btnEnviar.disabled = !(campoMsg?.value.trim() || midiaPendente);
    }

    if (!document.getElementById("estiloEnviarMsg")) {
        const estiloEnviar = document.createElement("style");
        estiloEnviar.id = "estiloEnviarMsg";
        estiloEnviar.textContent = `.btn-enviar-msg:disabled { opacity: 0.45; cursor: not-allowed; }`;
        document.head.appendChild(estiloEnviar);
    }

    function criarBotaoSolicitarOrcamento() {
        if (!formChat || document.getElementById("btn-solicitar-orcamento")) return;

        const btn = document.createElement("button");
        btn.type = "button";
        btn.id = "btn-solicitar-orcamento";
        btn.className = "btn-solicitar-orcamento";
        btn.title = "Solicitar orçamento";
        btn.setAttribute("aria-label", "Solicitar orçamento");
        btn.innerHTML = `<i class="fa-solid fa-file-lines" aria-hidden="true"></i><span>Solicitar orçamento</span>`;

        btn.addEventListener("click", () => {
            if (contatoAtual) gravarJSON(CHAVE_PERFIL_SELECIONADO, contatoAtual);
            window.location.href = ROTAS.ORCAMENTO;
        });

        const labelAnexo = inputAnexo
            ? formChat.querySelector(`label[for="${inputAnexo.id}"]`) || inputAnexo.closest("label")
            : null;

        if (labelAnexo && labelAnexo.parentNode === formChat) {
            labelAnexo.insertAdjacentElement("afterend", btn);
        } else if (inputAnexo && inputAnexo.parentNode === formChat) {
            inputAnexo.insertAdjacentElement("afterend", btn);
        } else if (campoMsg && campoMsg.parentNode === formChat) {
            campoMsg.insertAdjacentElement("afterend", btn);
        } else {
            formChat.appendChild(btn);
        }
    }

    criarBotaoSolicitarOrcamento();

    const acoesPreviaMidia = document.createElement("div");
    acoesPreviaMidia.className = "acoes-previa-midia";
    acoesPreviaMidia.innerHTML = `
        <button type="button" class="btn-previa-acao cancelar" id="btn-cancelar-previa">Cancelar</button>
        <button type="button" class="btn-previa-acao enviar" id="btn-enviar-previa">
            <i class="fa-solid fa-paper-plane" aria-hidden="true"></i> Enviar
        </button>
    `;
    const caixaPrevia = previaMidiaChat?.querySelector(".caixa-previa-midia") || previaMidiaChat;
    if (caixaPrevia) caixaPrevia.appendChild(acoesPreviaMidia);

    const btnCancelarPrevia = document.getElementById("btn-cancelar-previa");
    const btnEnviarPrevia = document.getElementById("btn-enviar-previa");

    const avisoVazioAside = document.createElement("div");
    avisoVazioAside.className = "aviso-sem-conversas-aside";
    avisoVazioAside.hidden = true;
    avisoVazioAside.innerHTML = `
        <div class="conteudo-aviso-vazio">
            <div class="icone-aviso-vazio"><i class="fa-regular fa-comments" aria-hidden="true"></i></div>
            <h3>Sem conversas por aqui</h3>
            <p>Nenhuma conversa ativa no momento.</p>
            <span>Use o botão + para iniciar uma conversa com seus contatos.</span>
        </div>
    `;
    barraLatContatos?.insertBefore(avisoVazioAside, listaContatosEl ? listaContatosEl.nextSibling : null);

    const avisoVazioSection = document.createElement("div");
    avisoVazioSection.className = "aviso-sem-conversas-section";
    avisoVazioSection.hidden = true;
    avisoVazioSection.innerHTML = `
        <div class="conteudo-aviso-vazio">
            <div class="icone-aviso-vazio"><i class="fa-regular fa-paper-plane" aria-hidden="true"></i></div>
            <h3>Nenhuma conversa ativa</h3>
            <p>Todas as conversas foram removidas da lista.</p>
            <span>Adicione ou reative um contato no botão + para iniciar uma conversa.</span>
        </div>
    `;
    if (areaChatEl) {
        if (formChat && formChat.parentNode === areaChatEl) {
            areaChatEl.insertBefore(avisoVazioSection, formChat);
        } else {
            areaChatEl.appendChild(avisoVazioSection);
        }
    }

    const listaContatosPainelEl = document.createElement("div");
    listaContatosPainelEl.className = "lista-contatos-painel";
    if (painelAdcContato) painelAdcContato.appendChild(listaContatosPainelEl);

    const menuPerfil = document.createElement("div");
    menuPerfil.className = "menu-contexto-chat";
    menuPerfil.hidden = true;
    menuPerfil.innerHTML = `<button type="button" class="acao-menu-chat" id="acao-ver-perfil">Ver perfil</button>`;
    document.body.appendChild(menuPerfil);

    const menuConversa = document.createElement("div");
    menuConversa.className = "menu-contexto-chat";
    menuConversa.hidden = true;
    menuConversa.innerHTML = `
        <button type="button" class="acao-menu-chat" id="acao-limpar-conversa">Limpar conversa</button>
        <button type="button" class="acao-menu-chat perigo" id="acao-apagar-conversa">Apagar conversa</button>
    `;
    document.body.appendChild(menuConversa);

    function fecharMenus() {
        menuPerfil.hidden = true;
        menuConversa.hidden = true;
    }

    function abrirMenuEm(menu, x, y) {
        fecharMenus();
        menu.hidden = false;
        const maxX = window.innerWidth - (menu.offsetWidth || 175) - 10;
        const maxY = window.innerHeight - (menu.offsetHeight || 80) - 10;
        menu.style.left = `${Math.max(10, Math.min(x, maxX))}px`;
        menu.style.top = `${Math.max(10, Math.min(y, maxY))}px`;
    }

    function irParaPerfilAtual() {
        if (!contatoAtual) return;
        gravarJSON(CHAVE_PERFIL_SELECIONADO, contatoAtual);
        window.location.href = ROTAS.PERFIL;
    }

    function abrirImagemAmpliada(src, alt = "Imagem ampliada") {
        if (!modalVisualizador || !corpoVisualizador || !src) return;
        if (btnImprimirDoc) btnImprimirDoc.hidden = true;
        if (tituloVisualizador) tituloVisualizador.textContent = alt;

        corpoVisualizador.innerHTML = "";
        const img = document.createElement("img");
        img.src = src;
        img.alt = alt;
        img.className = "imagem-ampliada-full";
        corpoVisualizador.appendChild(img);

        modalVisualizador.hidden = false;
    }

    function abrirDocumentoOrcamento(doc, profissionalNome) {
        if (!modalVisualizador || !corpoVisualizador || !doc) return;
        if (btnImprimirDoc) btnImprimirDoc.hidden = false;
        if (tituloVisualizador) {
            tituloVisualizador.textContent = `Documento de Solicitação — ${profissionalNome || "Profissional"}`;
        }

        const linhasCampos = Array.isArray(doc.campos)
            ? doc.campos.map((c) => `<p><strong>${escaparHTML(c.rotulo)}:</strong> ${escaparHTML(c.valor)}</p>`).join("")
            : "";

        const midiasHtml = Array.isArray(doc.midias) && doc.midias.length
            ? `<div class="galeria-doc-midias">${doc.midias.map((m) =>
                (m.tipo || "").startsWith("video/")
                    ? `<video src="${escaparHTML(m.dataUrl)}" controls></video>`
                    : `<img src="${escaparHTML(m.dataUrl)}" alt="${escaparHTML(m.nome || "Foto do serviço")}" class="img-doc-ampliavel">`
            ).join("")}</div>`
            : "";

        corpoVisualizador.innerHTML = `
            <div class="documento-orcamento-folha">
                <h4>Solicitação de Serviço e Orçamento (${escaparHTML(doc.idDoc || "DOC")})</h4>
                <p><strong>Data prevista do serviço:</strong> ${escaparHTML(doc.dataServico || "-")}</p>
                <p><strong>Horário:</strong> ${escaparHTML(doc.horarioServico || "-")}</p>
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
            if (midiaPendente) limparPreviaMidia();
        }
    });

    function limparPreviaMidia() {
        midiaPendente = null;
        if (inputAnexo) inputAnexo.value = "";
        if (conteudoPreviaMidia) conteudoPreviaMidia.innerHTML = "";
        if (legendaPreviaMidia) legendaPreviaMidia.textContent = "";
        if (previaMidiaChat) previaMidiaChat.hidden = true;
        atualizarBotaoEnviar();
    }

    btnFecharPrevia?.addEventListener("click", limparPreviaMidia);
    btnCancelarPrevia?.addEventListener("click", limparPreviaMidia);
    btnEnviarPrevia?.addEventListener("click", () => {
        if (midiaPendente) enviarMensagem();
    });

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
                legendaPreviaMidia.textContent = arquivo.name;
                previaMidiaChat.hidden = false;
            }
            atualizarBotaoEnviar();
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
        if (areaMensagens) areaMensagens.scrollTop = areaMensagens.scrollHeight;
    }

    function obterChaveHistorico(contato) {
        return contato?.idPerfil || contato?.id || contato?.idNumerico || "";
    }

    function obterHistorico(contato) {
        const chave = obterChaveHistorico(contato);
        if (!chave) return [];
        if (!historicos[chave]) {
            if (contato.ehPrimeiro) {
                const ontem = Date.now() - 24 * 60 * 60 * 1000;
                historicos[chave] = [
                    { tipo: "enviada", texto: "Olá! Gostaria de saber se você pode fazer uma pintura residencial.", timestamp: ontem },
                    { tipo: "recebida", foto: contato.foto, nome: contato.nome, texto: "Olá! Sim, consigo. Pode me enviar fotos ou detalhes do ambiente.", timestamp: ontem + 60000 }
                ];
            } else {
                historicos[chave] = [];
            }
            gravarJSON(CHAVE_HISTORICOS, historicos);
        }
        return historicos[chave];
    }

    function estaAtivoNaLista(idPerfil, idNumerico = "") {
        const card = listaContatosEl?.querySelector(
            `.card-contato[data-id-perfil="${idPerfil}"]${idNumerico ? `, .card-contato[data-id-numerico="${idNumerico}"]` : ""}`
        );
        return Boolean(card && card.dataset.oculto !== "1" && card.style.display !== "none");
    }

    function renderizarListaContatosNoPainel() {
        if (!listaContatosPainelEl) return;
        const dir = obterDiretorioCompleto();
        const idsDisponiveis = Array.from(new Set([...ORDEM_BASE, ...contatosExtra]));

        const ativosHtml = [];
        const inativosHtml = [];

        idsDisponiveis.forEach((idChave) => {
            const info = dir[idChave] || dir[String(idChave).toUpperCase()];
            if (!info) return;
            const idPerfil = info.idPerfil || String(idChave).toUpperCase();
            const idNum = info.idNumerico || normalizarIdNumerico(idChave) || "";
            const ativo = estaAtivoNaLista(idPerfil, idNum);

            if (ativo) {
                ativosHtml.push(`
                    <div class="item-contato-painel ativo-item" data-id-alvo="${escaparHTML(idPerfil)}">
                        <img src="${escaparHTML(info.foto)}" alt="${escaparHTML(info.nome)}">
                        <div class="info-contato-painel">
                            <strong>${escaparHTML(info.nome)}</strong>
                            <span>${escaparHTML(info.profissao)}</span>
                        </div>
                        <span class="tag-status-painel adicionada">Na conversa</span>
                    </div>
                `);
            } else {
                inativosHtml.push(`
                    <button type="button" class="item-contato-painel inativo-item" data-id-alvo="${escaparHTML(idPerfil)}">
                        <img src="${escaparHTML(info.foto)}" alt="${escaparHTML(info.nome)}">
                        <div class="info-contato-painel">
                            <strong>${escaparHTML(info.nome)}</strong>
                            <span>${escaparHTML(info.profissao)}</span>
                        </div>
                        <span class="tag-status-painel iniciar">Iniciar chat</span>
                    </button>
                `);
            }
        });

        listaContatosPainelEl.innerHTML = `
            <div class="grupo-painel-contatos">
                <span class="titulo-grupo-painel">Contatos inativos (${inativosHtml.length})</span>
                ${inativosHtml.length ? inativosHtml.join("") : `<p class="vazio-grupo-painel">Todos os contatos já estão nas conversas ativas.</p>`}
            </div>
            <div class="grupo-painel-contatos">
                <span class="titulo-grupo-painel">Conversas ativas (${ativosHtml.length})</span>
                ${ativosHtml.length ? ativosHtml.join("") : `<p class="vazio-grupo-painel">Nenhuma conversa ativa.</p>`}
            </div>
        `;

        listaContatosPainelEl.querySelectorAll(".inativo-item").forEach((btn) => {
            btn.addEventListener("click", () => {
                const idAlvo = btn.dataset.idAlvo;
                if (idAlvo) {
                    ativarContatoNaConversa(idAlvo, true);
                    if (painelAdcContato) painelAdcContato.hidden = true;
                }
            });
        });
    }

    function mostrarAreaConversaNormal() {
        areaChatEl?.classList.remove("sem-conversas");
        if (listaContatosEl) listaContatosEl.hidden = false;
        if (avisoVazioAside) avisoVazioAside.hidden = true;
        if (topoChat) { topoChat.hidden = false; topoChat.style.display = ""; }
        if (areaMensagens) { areaMensagens.hidden = false; areaMensagens.style.display = ""; }
        if (formChat) { formChat.hidden = false; formChat.style.display = ""; }
        if (avisoVazioSection) avisoVazioSection.hidden = true;
        if (topoStatus) { topoStatus.hidden = false; topoStatus.style.display = ""; }
    }

    function ativarEstadoSemConversas() {
        contatoAtual = null;
        limparPreviaMidia();
        areaChatEl?.classList.add("sem-conversas");

        if (listaContatosEl) listaContatosEl.hidden = true;
        if (avisoVazioAside) avisoVazioAside.hidden = false;
        if (topoChat) { topoChat.hidden = true; topoChat.style.display = "none"; }
        if (areaMensagens) { areaMensagens.hidden = true; areaMensagens.style.display = "none"; }
        if (formChat) { formChat.hidden = true; formChat.style.display = "none"; }
        if (avisoVazioSection) avisoVazioSection.hidden = false;

        if (topoFoto) { topoFoto.removeAttribute("src"); topoFoto.alt = ""; }
        if (topoNome) topoNome.textContent = "";
        if (topoProf) topoProf.innerHTML = "";
        if (topoStatus) {
            topoStatus.className = "";
            topoStatus.innerHTML = "";
            topoStatus.hidden = true;
            topoStatus.style.display = "none";
        }
        if (areaMensagens) areaMensagens.innerHTML = "";
        renderizarListaContatosNoPainel();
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
                div.className = "status-orcamento clicavel-documento";
                div.title = "Clique para abrir o documento da solicitação";
                div.innerHTML = `
                    <div style="display:flex;align-items:center;gap:8px;">
                        <i class="fa-solid fa-file" aria-hidden="true"></i>
                        <p>Solicitação de orçamento enviada.</p>
                    </div>
                    <span class="subtexto-documento">Clique para visualizar documento / PDF</span>
                `;
                if (m.documento) {
                    div.addEventListener("click", () => abrirDocumentoOrcamento(m.documento, contatoAtual.nome));
                }
                areaMensagens.appendChild(div);
            }
        });

        rolarFim();
    }

    function lerDadosCard(li, idx) {
        const idPerfil = (li.dataset.idPerfil || `PRF-${String(idx + 1).padStart(3, "0")}`).toUpperCase();
        const idNumerico = normalizarIdNumerico(li.dataset.idNumerico || DIRETORIO_PERFIS[idPerfil]?.idNumerico || "");
        const nome = li.querySelector(".nome-contato")?.textContent.trim() || `Profissional ${idx + 1}`;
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
            id: li.dataset.contatoId || idPerfil,
            idPerfil,
            idNumerico,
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

        mostrarAreaConversaNormal();

        todosCards.forEach((c) => c.classList.remove("ativo"));
        li.classList.add("ativo");

        contatoAtual = lerDadosCard(li, idx);

        if (topoNome) topoNome.textContent = contatoAtual.nome;
        if (topoProf) {
            topoProf.innerHTML = `${escaparHTML(contatoAtual.profissao)} <span class="localizacao-ctt"><i class="fa-solid fa-location-dot" aria-hidden="true"></i> ${escaparHTML(contatoAtual.localizacao)}</span>`;
        }
        if (topoFoto) {
            topoFoto.src = contatoAtual.foto;
            topoFoto.alt = contatoAtual.alt;
        }
        if (topoStatus) {
            topoStatus.hidden = false;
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
            alvoContextoId = li.dataset.idPerfil || li.dataset.contatoId || li.dataset.idNumerico || null;
            abrirMenuEm(menuConversa, e.clientX, e.clientY);
        });
    }

    function criarCardExtra(chaveId, info) {
        const idPerfil = (info.idPerfil || String(chaveId)).toUpperCase();
        const idNum = normalizarIdNumerico(info.idNumerico || chaveId);
        const li = document.createElement("li");
        li.className = "card-contato";
        li.dataset.idPerfil = idPerfil;
        if (idNum) li.dataset.idNumerico = idNum;
        li.dataset.contatoId = idPerfil;
        li.dataset.extra = "1";

        const clsStatus = info.isOnline ? "status-online" : "status-offline";
        const txtStatus = info.isOnline ? "Online" : "Offline";

        li.innerHTML = `
            <label for="ver-conversa" class="label-contato" tabindex="0">
                <img src="${escaparHTML(info.foto || "imgchat/foto de perfil.svg")}" alt="Foto de ${escaparHTML(info.nome)}">
                <div class="info-contato">
                    <h3 class="nome-contato">${escaparHTML(info.nome)}</h3>
                    <p class="prof-contato">${escaparHTML(info.profissao || "Prestação de Serviço")} <span class="localizacao-ctt"><i
                                class="fa-solid fa-location-dot" aria-hidden="true"></i> ${escaparHTML(info.localizacao || "São Paulo, SP")}</span></p>
                </div>
                <span class="${clsStatus}"><i class="fa-solid fa-circle" aria-hidden="true"></i> ${txtStatus}</span>
            </label>
        `;

        listaContatosEl.appendChild(li);
        configurarEventosCard(li);
        return li;
    }

    const cardsIniciais = Array.from(listaContatosEl?.querySelectorAll(".card-contato") || []);
    cardsIniciais.forEach((li, idx) => {
        const idPerfil = (li.dataset.idPerfil || `PRF-${String(idx + 1).padStart(3, "0")}`).toUpperCase();
        const idNum = normalizarIdNumerico(li.dataset.idNumerico || DIRETORIO_PERFIS[idPerfil]?.idNumerico || "");
        li.dataset.idPerfil = idPerfil;
        if (idNum) li.dataset.idNumerico = idNum;
        li.dataset.contatoId = idPerfil;
        if (contatosOcultos.includes(idPerfil) || (idNum && contatosOcultos.includes(idNum))) {
            li.dataset.oculto = "1";
            li.style.display = "none";
        }
        configurarEventosCard(li);
    });

    if (Array.isArray(contatosExtra) && listaContatosEl) {
        const dir = obterDiretorioCompleto();
        contatosExtra.forEach((idExtra) => {
            const chave = String(idExtra).toUpperCase();
            if (dir[chave] && !contatosOcultos.includes(chave)) {
                criarCardExtra(chave, dir[chave]);
            }
        });
    }

    const primeiroVisivel = Array.from(listaContatosEl?.querySelectorAll(".card-contato") || []).find(
        (c) => c.dataset.oculto !== "1" && c.style.display !== "none"
    );
    if (primeiroVisivel) {
        selecionarCard(primeiroVisivel, false);
    } else {
        ativarEstadoSemConversas();
    }
    renderizarListaContatosNoPainel();

    if (inputBusca) {
        inputBusca.addEventListener("input", () => {
            const termo = inputBusca.value.trim().toLowerCase();
            const somenteDigitos = termo.replace(/\D+/g, "");
            const dir = obterDiretorioCompleto();
            const cards = Array.from(listaContatosEl?.querySelectorAll(".card-contato") || []);

            cards.forEach((li) => {
                if (li.dataset.oculto === "1") {
                    li.style.display = "none";
                    return;
                }
                const idP = (li.dataset.idPerfil || "").toLowerCase();
                const idNum = (li.dataset.idNumerico || dir[li.dataset.idPerfil]?.idNumerico || "").toLowerCase();
                const nome = (li.querySelector(".nome-contato")?.textContent || "").toLowerCase();
                const prof = (li.querySelector(".prof-contato")?.textContent || "").toLowerCase();

                const bateTexto = !termo || nome.includes(termo) || prof.includes(termo) || idP.includes(termo) || idNum.includes(termo);
                const bateIdNum = Boolean(somenteDigitos && idNum.includes(somenteDigitos));

                li.style.display = bateTexto || bateIdNum ? "" : "none";
            });
        });
    }

    function ativarContatoNaConversa(chaveBusca, abrirConversa = true) {
        if (!listaContatosEl) return false;
        const dir = obterDiretorioCompleto();
        const info = dir[chaveBusca];
        if (!info) return false;

        const idPerfil = info.idPerfil || chaveBusca;
        const idNum = info.idNumerico || normalizarIdNumerico(chaveBusca) || "";

        contatosOcultos = contatosOcultos.filter((id) => id !== idPerfil && id !== idNum && id !== chaveBusca);
        gravarJSON(CHAVE_CONTATOS_OCULTOS, contatosOcultos);

        let li = listaContatosEl.querySelector(
            `.card-contato[data-id-perfil="${idPerfil}"]${idNum ? `, .card-contato[data-id-numerico="${idNum}"]` : ""}`
        );

        if (li) {
            li.dataset.oculto = "0";
            li.style.display = "";
        } else {
            li = criarCardExtra(idPerfil, info);
            if (!ORDEM_BASE.includes(idPerfil) && !contatosExtra.includes(idPerfil)) {
                contatosExtra.push(idPerfil);
                gravarJSON(CHAVE_CONTATOS_EXTRA, contatosExtra);
            }
        }

        selecionarCard(li, abrirConversa);
        renderizarListaContatosNoPainel();
        return true;
    }

    if (btnAdcCtt && painelAdcContato) {
        btnAdcCtt.addEventListener("click", (e) => {
            e.stopPropagation();
            fecharMenus();
            if (msgFeedbackAdc) msgFeedbackAdc.textContent = "";
            renderizarListaContatosNoPainel();
            painelAdcContato.hidden = !painelAdcContato.hidden;
            if (!painelAdcContato.hidden && inputIdPerfil) inputIdPerfil.focus();
        });
    }

    btnFecharAdc?.addEventListener("click", () => {
        if (painelAdcContato) painelAdcContato.hidden = true;
        if (msgFeedbackAdc) msgFeedbackAdc.textContent = "";
    });

    formAdcContato?.addEventListener("submit", (e) => {
        e.preventDefault();
        const bruto = (inputIdPerfil?.value || "").trim();
        const idNum = normalizarIdNumerico(bruto);
        const chaveBusca = idNum || bruto.toUpperCase();
        if (!chaveBusca || !listaContatosEl) return;

        const dir = obterDiretorioCompleto();
        const info = dir[chaveBusca];

        if (!info) {
            if (msgFeedbackAdc) msgFeedbackAdc.textContent = "ID numérico não encontrado.";
            return;
        }

        const idPerfil = info.idPerfil || chaveBusca;
        if (estaAtivoNaLista(idPerfil, info.idNumerico || idNum)) {
            if (msgFeedbackAdc) msgFeedbackAdc.textContent = "Este contato já está na sua lista.";
            const existente = listaContatosEl.querySelector(`.card-contato[data-id-perfil="${idPerfil}"]`);
            if (existente) selecionarCard(existente, true);
            return;
        }

        if (msgFeedbackAdc) msgFeedbackAdc.textContent = "";
        if (inputIdPerfil) inputIdPerfil.value = "";
        if (painelAdcContato) painelAdcContato.hidden = true;

        ativarContatoNaConversa(chaveBusca, true);
    });

    if (topoFoto) {
        topoFoto.style.cursor = "pointer";
        topoFoto.addEventListener("click", (e) => {
            e.stopPropagation();
            fecharMenus();
            irParaPerfilAtual();
        });
        topoFoto.addEventListener("contextmenu", (e) => {
            e.preventDefault();
            e.stopPropagation();
            abrirMenuEm(menuPerfil, e.clientX, e.clientY);
        });
    }

    document.getElementById("acao-ver-perfil")?.addEventListener("click", () => {
        fecharMenus();
        irParaPerfilAtual();
    });

    areaMensagens?.addEventListener("contextmenu", (e) => {
        e.preventDefault();
        if (!contatoAtual) return;
        alvoContextoId = obterChaveHistorico(contatoAtual);
        abrirMenuEm(menuConversa, e.clientX, e.clientY);
    });

    topoChat?.addEventListener("contextmenu", (e) => {
        if (e.target === topoFoto || topoFoto?.contains(e.target)) return;
        e.preventDefault();
        if (!contatoAtual) return;
        alvoContextoId = obterChaveHistorico(contatoAtual);
        abrirMenuEm(menuConversa, e.clientX, e.clientY);
    });

    document.getElementById("acao-limpar-conversa")?.addEventListener("click", () => {
        fecharMenus();
        const idAlvo = alvoContextoId || obterChaveHistorico(contatoAtual);
        if (!idAlvo) return;

        if (configs.confirmarApagar && !window.confirm("Deseja realmente limpar as mensagens desta conversa?")) {
            return;
        }

        historicos[idAlvo] = [];
        gravarJSON(CHAVE_HISTORICOS, historicos);

        if (obterChaveHistorico(contatoAtual) === idAlvo) {
            renderizarConversa();
        }
    });

    document.getElementById("acao-apagar-conversa")?.addEventListener("click", () => {
        fecharMenus();
        const idAlvo = alvoContextoId || obterChaveHistorico(contatoAtual);
        if (!idAlvo || !listaContatosEl) return;

        if (configs.confirmarApagar && !window.confirm("Deseja realmente apagar esta conversa?")) {
            return;
        }

        delete historicos[idAlvo];
        gravarJSON(CHAVE_HISTORICOS, historicos);

        const cardAlvo = listaContatosEl.querySelector(
            `.card-contato[data-id-perfil="${idAlvo}"], .card-contato[data-contato-id="${idAlvo}"], .card-contato[data-id-numerico="${idAlvo}"]`
        );

        let proximoVisivel = null;
        if (cardAlvo) {
            const todosCards = Array.from(listaContatosEl.querySelectorAll(".card-contato"));
            const idxAlvo = todosCards.indexOf(cardAlvo);
            const visiveis = todosCards.filter((c) => c !== cardAlvo && c.dataset.oculto !== "1" && c.style.display !== "none");
            proximoVisivel = visiveis.find((c) => todosCards.indexOf(c) > idxAlvo) || visiveis[0] || null;

            if (cardAlvo.dataset.extra === "1" && !ORDEM_BASE.includes(cardAlvo.dataset.idPerfil)) {
                cardAlvo.remove();
                contatosExtra = contatosExtra.filter((id) => id !== idAlvo && id !== cardAlvo.dataset.idPerfil);
                gravarJSON(CHAVE_CONTATOS_EXTRA, contatosExtra);
            } else {
                cardAlvo.dataset.oculto = "1";
                cardAlvo.style.display = "none";
                const marcadores = [idAlvo, cardAlvo.dataset.idPerfil, cardAlvo.dataset.idNumerico].filter(Boolean);
                marcadores.forEach((m) => {
                    if (!contatosOcultos.includes(m)) contatosOcultos.push(m);
                });
                gravarJSON(CHAVE_CONTATOS_OCULTOS, contatosOcultos);
            }
        } else {
            proximoVisivel = Array.from(listaContatosEl.querySelectorAll(".card-contato")).find(
                (c) => c.dataset.oculto !== "1" && c.style.display !== "none"
            ) || null;
        }

        if (proximoVisivel) {
            selecionarCard(proximoVisivel, false);
            renderizarListaContatosNoPainel();
        } else {
            ativarEstadoSemConversas();
        }
    });

    document.addEventListener("click", (e) => {
        if (!menuPerfil.contains(e.target) && e.target !== topoFoto) menuPerfil.hidden = true;
        if (!menuConversa.contains(e.target)) menuConversa.hidden = true;
    });

    function enviarMensagem() {
        if (!contatoAtual || !campoMsg || !areaMensagens) return;

        const texto = campoMsg.value.trim();
        if (!texto && !midiaPendente) return;

        const lista = obterHistorico(contatoAtual);
        const agora = Date.now();

        if (texto) {
            lista.push({ tipo: "enviada", texto, timestamp: agora });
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
        atualizarBotaoEnviar();
        campoMsg.focus();
    }

    campoMsg?.addEventListener("input", atualizarBotaoEnviar);
    atualizarBotaoEnviar();

    formChat?.addEventListener("submit", (e) => {
        e.preventDefault();
        enviarMensagem();
    });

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

        lista.push({ tipo: "orcamento", documento, timestamp: Date.now() });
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

/* ==========================================
   ORÇAMENTO
========================================== */
document.addEventListener("DOMContentLoaded", () => {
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
            selecionados.map((file) => new Promise((resolve) => {
                const reader = new FileReader();
                reader.onload = () => resolve({ nome: file.name, tipo: file.type, dataUrl: reader.result });
                reader.onerror = () => resolve(null);
                reader.readAsDataURL(file);
            }))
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
                if (inp.files && inp.files.length) todos.push(...Array.from(inp.files));
            });
            if (todos.length > MAX_ARQUIVOS) {
                mostrarErro(`Você pode anexar no máximo ${MAX_ARQUIVOS} fotos ou vídeos.`);
            }
            const lidos = await lerArquivosAteLimite(todos);
            atualizarPreviaMidias(lidos);
        });
    });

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
        if (alvo.tagName === "TEXTAREA" && e.shiftKey) return;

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

        // Versão demonstrativa
        mostrarAviso();
        return;

        /* Lógica pronta para integração futura:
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

        if (camposTextoRelevantes.some((el) => !(el.value || "").trim()) || camposPreenchidos.length === 0) {
            mostrarErro("Preencha todas as informações da solicitação antes de enviar.");
            return;
        }

        if (!midiasPreparadas.length && inputsArquivo.length) {
            const todos = [];
            inputsArquivo.forEach((inp) => {
                if (inp.files && inp.files.length) todos.push(...Array.from(inp.files));
            });
            if (todos.length) midiasPreparadas = await lerArquivosAteLimite(todos);
        }

        const documentoOrcamento = {
            idDoc: `DOC-${Date.now()}`,
            criadoEm: new Date().toISOString(),
            dataServico: dataTexto,
            horarioServico: horarioTexto,
            campos: camposPreenchidos,
            midias: midiasPreparadas
        };

        try {
            localStorage.setItem("temQuemFaz_orcamento_enviado", "true");
            localStorage.setItem("temQuemFaz_orcamento_documento", JSON.stringify(documentoOrcamento));
        } catch (err) {
            localStorage.removeItem("temQuemFaz_orcamento_enviado");
            localStorage.removeItem("temQuemFaz_orcamento_documento");
            mostrarErro("Os anexos são grandes demais para esta versão demonstrativa. Tente fotos menores ou menos arquivos.");
            return;
        }

        window.location.href = ROTAS.CHAT;
        */
    });
});

/* ==========================================
   INTERAÇÕES DO FEED, PERFIL E DESTAQUES
========================================== */
(() => {
    const $ = (seletor, base = document) => base.querySelector(seletor);
    const $$ = (seletor, base = document) => base.querySelectorAll(seletor);
    const Autores = window.TQFAutores;

    const fotoSegura = (url) => (url && !/^(\w+:|\/\/)/.test(url) ? url : '');

    const slug = (texto) => String(texto || '')
        .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
        .toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');

    const formatarNumero = (n) => {
        n = Number(n);
        if (!Number.isFinite(n)) return '0';
        return n >= 1000 ? (Math.round(n / 100) / 10).toString().replace('.', ',') + ' mil' : String(n);
    };

    const CHAVE_SEGUINDO = 'temQuemFaz_seguindo';
    const lerSeguindo = () => {
        try {
            const lista = JSON.parse(localStorage.getItem(CHAVE_SEGUINDO));
            return Array.isArray(lista) ? lista : [];
        } catch {
            return [];
        }
    };
    const salvarSeguindo = (id, ativo) => {
        const lista = lerSeguindo().filter((x) => x !== id);
        if (ativo) lista.push(id);
        try {
            localStorage.setItem(CHAVE_SEGUINDO, JSON.stringify(lista));
        } catch { /* sem armazenamento */ }
    };

    function completarAutor(dados) {
        const nome = String(dados.nome || '').trim() || 'Profissional';
        const profissao = String(dados.profissao || '').trim() || 'Prestação de Serviço';
        const cidade = String(dados.localCard || dados.atendimento?.cidade || '').trim() || 'São Paulo, SP';
        const est = dados.estatisticas || {};
        const atend = dados.atendimento || {};

        return {
            id: dados.id || 'EXT-' + slug(nome),
            nome,
            usuario: dados.usuario || slug(nome).replace(/-/g, '.'),
            profissao,
            localCard: cidade,
            foto: dados.foto || '',
            verificado: Boolean(dados.verificado),
            bio: dados.bio || `${profissao}. Atendimento em ${cidade}. Envie uma mensagem ou peça um orçamento.`,
            estatisticas: {
                publicacoes: est.publicacoes ?? 0,
                seguidores: est.seguidores ?? 0,
                servicos: est.servicos ?? 0
            },
            servicos: dados.servicos && dados.servicos.length ? dados.servicos : [profissao],
            atendimento: {
                mapa: atend.mapa || cidade,
                cidade: atend.cidade || cidade,
                descricao: atend.descricao && atend.descricao.length ? atend.descricao : [`Atende ${cidade} e região.`]
            },
            membroDesde: dados.membroDesde || 'Dezembro de 2026'
        };
    }

    function montarPerfil(autor, opcoes = {}) {
        document.title = `${autor.nome} | Perfil`;

        const foto = $('.fotoPerfil img');
        if (foto) {
            foto.src = autor.foto || opcoes.foto || 'img/icon-login.png';
            foto.alt = `Foto de ${autor.nome}`;
        }

        const titulo = $('.infoPerfil .nomePerfil');
        if (titulo) {
            const selo = $('i', titulo);
            titulo.textContent = autor.nome + ' ';
            if (selo) {
                selo.hidden = !autor.verificado;
                titulo.append(selo);
            }
        }

        const usuario = $('.usuarioPerfil');
        if (usuario) usuario.textContent = '@' + autor.usuario;

        const bio = $('.bioPerfil');
        if (bio) bio.textContent = autor.bio;

        const seloFoto = $('.seloFoto');
        const seloVerificado = $('.seloVerificado');
        if (seloFoto) seloFoto.hidden = !autor.verificado;
        if (seloVerificado) seloVerificado.hidden = !autor.verificado;

        const seguindoAgora = lerSeguindo().includes(autor.id);
        const estatisticas = [
            { valor: autor.estatisticas.publicacoes, singular: 'Publicação', plural: 'Publicações' },
            { valor: Number(autor.estatisticas.seguidores) + (seguindoAgora ? 1 : 0), singular: 'Seguidor', plural: 'Seguidores' },
            { valor: autor.estatisticas.servicos, singular: 'Serviço', plural: 'Serviços' }
        ];
        $$('.estatistica').forEach((bloco, i) => {
            const item = estatisticas[i];
            if (!item) return;
            $('strong', bloco).textContent = formatarNumero(item.valor);
            $('span', bloco).textContent = Number(item.valor) === 1 ? item.singular : item.plural;
        });

        const listaServicos = $('.listaServicos');
        if (listaServicos) {
            listaServicos.replaceChildren(...autor.servicos.map((servico) => {
                const li = document.createElement('li');
                li.textContent = servico;
                return li;
            }));
        }

        const consulta = encodeURIComponent(autor.atendimento.mapa);
        const linkMapa = $('.linkEditar[target="_blank"]');
        if (linkMapa) linkMapa.href = `https://www.google.com/maps/search/?api=1&query=${consulta}`;

        const iframe = $('.mapaArea iframe');
        if (iframe) {
            iframe.src = `https://maps.google.com/maps?q=${consulta}&t=&z=12&ie=UTF8&iwloc=&output=embed`;
            iframe.title = `Mapa da área de atendimento - ${autor.atendimento.cidade}`;
        }

        const cidade = $('.cidadeArea');
        if (cidade) cidade.textContent = autor.atendimento.cidade;

        const descricao = $('.descricaoArea');
        if (descricao) {
            const partes = [];
            autor.atendimento.descricao.forEach((linha, i) => {
                if (i > 0) partes.push(document.createElement('br'));
                partes.push(linha);
            });
            descricao.replaceChildren(...partes);
        }

        const membro = $('.membroDesde');
        if (membro) {
            const icone = $('i', membro);
            membro.replaceChildren(...(icone ? [icone] : []), ' Membro desde ' + autor.membroDesde);
        }

        prepararAcoesPerfil(autor);
    }

    function prepararAcoesPerfil(autor) {
        const fotoAtual = $('.fotoPerfil img')?.getAttribute('src') || '';

        const abrir = (pagina) => {
            const dados = new URLSearchParams({
                id: autor.id,
                nome: autor.nome,
                profissao: autor.profissao,
                local: autor.localCard,
                foto: fotoAtual
            });
            window.location.href = `${pagina}?${dados}`;
        };

        const novoBotao = (classe, icone, texto, aoClicar) => {
            const botao = document.createElement('button');
            botao.type = 'button';
            botao.className = classe;
            botao.innerHTML = `<i class="fa-solid ${icone}" aria-hidden="true"></i> `;
            botao.append(texto);
            botao.addEventListener('click', aoClicar);
            return botao;
        };

        const botaoEditar = $('#btnEditarPerfil');
        const botaoCompartilhar = $('.btnCompartilhar');
        const acoes = $('.acoesPerfil');
        if (acoes) acoes.style.flexWrap = 'wrap';

        const botaoIcone = (icone, rotulo, aoClicar) => {
            const botao = document.createElement('button');
            botao.type = 'button';
            botao.className = 'btnMais';
            botao.setAttribute('aria-label', rotulo);
            botao.title = rotulo;
            botao.innerHTML = `<i class="fa-solid ${icone}" aria-hidden="true"></i>`;
            botao.addEventListener('click', aoClicar);
            return botao;
        };

        const mensagem = botaoIcone('fa-comments', 'Enviar mensagem', () => abrir(ROTAS.CHAT));
        const orcamento = botaoIcone('fa-file-invoice-dollar', 'Pedir orçamento', () => abrir(ROTAS.ORCAMENTO));
        if (botaoCompartilhar) {
            botaoCompartilhar.replaceWith(mensagem);
            mensagem.after(orcamento);
        }

        const blocoSeguidores = $$('.estatistica')[1];
        const numeroSeguidores = blocoSeguidores ? $('strong', blocoSeguidores) : null;
        const base = Number(autor.estatisticas.seguidores) || 0;
        let seguindo = lerSeguindo().includes(autor.id);

        const seguir = novoBotao('btnEditar', 'fa-user-plus', 'Seguir', () => {
            seguindo = !seguindo;
            salvarSeguindo(autor.id, seguindo);
            pintarSeguir();
        });

        function pintarSeguir() {
            seguir.className = seguindo ? 'btnCompartilhar' : 'btnEditar';
            seguir.setAttribute('aria-pressed', String(seguindo));
            seguir.innerHTML = `<i class="fa-solid ${seguindo ? 'fa-user-check' : 'fa-user-plus'}" aria-hidden="true"></i> `;
            seguir.append(seguindo ? 'Seguindo' : 'Seguir');
            if (numeroSeguidores) numeroSeguidores.textContent = formatarNumero(base + (seguindo ? 1 : 0));
        }

        pintarSeguir();
        if (botaoEditar) botaoEditar.replaceWith(seguir);
        else if (acoes) acoes.prepend(seguir);

        $$('.topoSecao .linkEditar[href="#"]').forEach((link) => { link.style.display = 'none'; });
    }

    /* ---------- HOME / FEED ---------- */
    $$('.cardPost [data-requer-login], .btnSeguirAside').forEach((b) => b.removeAttribute('data-requer-login'));

    $$('.seguirCard, .btnSeguirAside').forEach((botao) => {
        botao.addEventListener('click', () => {
            const seguindo = botao.classList.toggle('seguindo');
            botao.textContent = seguindo ? 'Seguindo' : 'Seguir';
        });
    });

    function marcar(botao, ativo) {
        const mudou = botao.classList.contains('ativo') !== ativo;
        botao.classList.toggle('ativo', ativo);
        botao.setAttribute('aria-pressed', ativo);
        const icone = $('i', botao);
        if (icone) {
            icone.classList.toggle('fa-solid', ativo);
            icone.classList.toggle('fa-regular', !ativo);
        }

        let contador = $('.contador', botao);
        if (!contador) {
            contador = document.createElement('span');
            contador.className = 'contador';
            contador.dataset.total = '0';
            botao.append(contador);
        }

        if (mudou) {
            const total = Math.max(0, Number(contador.dataset.total) + (ativo ? 1 : -1));
            contador.dataset.total = total;
            contador.textContent = total > 0 ? total : '';
        }
    }

    /* ---------- AVALIAÇÃO (ESTRELA) ---------- */
    const CHAVE_NOTAS = 'temQuemFaz_avaliacoes';
    const lerNotas = () => {
        try {
            const notas = JSON.parse(localStorage.getItem(CHAVE_NOTAS));
            return notas && typeof notas === 'object' && !Array.isArray(notas) ? notas : {};
        } catch {
            return {};
        }
    };
    const salvarNota = (chave, nota) => {
        const notas = lerNotas();
        if (nota) notas[chave] = nota;
        else delete notas[chave];
        try {
            localStorage.setItem(CHAVE_NOTAS, JSON.stringify(notas));
        } catch { /* sem armazenamento */ }
    };
    const formatarNota = (n) => Number(n).toFixed(1).replace('.', ',');

    function criarEstilosAvaliacao() {
        if ($('#estiloAvaliacao')) return;
        const estilo = document.createElement('style');
        estilo.id = 'estiloAvaliacao';
        estilo.textContent = `
            .avalPopover {
                position: fixed;
                z-index: 9000;
                padding: 10px 14px 12px;
                background: #FFFFFF;
                border: 1px solid #E8E8E8;
                border-radius: 12px;
                box-shadow: 0 6px 24px rgba(0, 0, 0, 0.18);
                font-family: 'Roboto', 'Segoe UI', Arial, sans-serif;
                text-align: center;
            }
            .avalPopover p { margin: 0 0 6px; font-size: 12px; color: #6B7280; }
            .avalEstrelas { display: flex; justify-content: center; gap: 4px; }
            .avalEstrela {
                padding: 2px;
                border: none;
                background: transparent;
                font-size: 24px;
                line-height: 1;
                color: #D1D5DB;
                cursor: pointer;
            }
            .avalEstrela.cheia { color: #F59E0B; }
            .avalEstrela:focus-visible, .avalRemover:focus-visible { outline: 2px solid #F97316; border-radius: 4px; }
            .avalRemover {
                margin-top: 6px;
                padding: 0;
                border: none;
                background: transparent;
                font-size: 12px;
                color: #6B7280;
                text-decoration: underline;
                cursor: pointer;
            }
            .btnAvaliacaoPost.avaliado i { color: #F59E0B; }
            .btnAvaliacaoPost .notaAvaliacao { font-weight: 700; }
            .cardPost .btnCurtir, .cardPost .btnAvaliacaoPost {
                display: inline-flex;
                align-items: center;
                gap: 4px;
            }
            .cardPost .btnCurtir .contador, .cardPost .btnAvaliacaoPost .contador {
                font-size: 15px !important;
                line-height: 1 !important;
                margin: 0 !important;
            }
        `;
        document.head.appendChild(estilo);
    }

    let popoverAberto = null;
    function fecharAvaliacao() {
        if (!popoverAberto) return;
        popoverAberto.remove();
        popoverAberto = null;
    }

    document.addEventListener('click', (e) => {
        if (popoverAberto && !popoverAberto.contains(e.target) && !e.target.closest('.btnAvaliacaoPost')) {
            fecharAvaliacao();
        }
    });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') fecharAvaliacao(); });
    window.addEventListener('resize', fecharAvaliacao);
    window.addEventListener('scroll', fecharAvaliacao, { passive: true });

    function configurarAvaliacao(card, chave, nomeProfissional) {
        const botao = $('.btnAvaliacaoPost', card);
        if (!botao) return;

        criarEstilosAvaliacao();
        botao.setAttribute('aria-haspopup', 'true');

        let icone = $('i', botao);
        if (!icone) {
            icone = document.createElement('i');
            icone.className = 'fa-regular fa-star';
            icone.setAttribute('aria-hidden', 'true');
            botao.prepend(icone);
        }

        const pintar = () => {
            const nota = Number(lerNotas()[chave]) || 0;
            let numero = $('.notaAvaliacao', botao);

            botao.classList.toggle('avaliado', nota > 0);
            botao.setAttribute('aria-pressed', String(nota > 0));
            icone.classList.toggle('fa-solid', nota > 0);
            icone.classList.toggle('fa-regular', nota === 0);

            if (nota > 0) {
                if (!numero) {
                    numero = document.createElement('span');
                    numero.className = 'contador notaAvaliacao';
                    botao.append(numero);
                }
                numero.textContent = formatarNota(nota);
                botao.setAttribute('aria-label', `Sua avaliação: ${formatarNota(nota)} de 5. Alterar avaliação`);
            } else {
                if (numero) numero.remove();
                botao.setAttribute('aria-label', 'Avaliar profissional');
            }
        };

        pintar();

        botao.addEventListener('click', () => {
            if (popoverAberto && popoverAberto.dataset.dono === chave) {
                fecharAvaliacao();
                return;
            }
            fecharAvaliacao();

            const notaAtual = Number(lerNotas()[chave]) || 0;
            const pop = document.createElement('div');
            pop.className = 'avalPopover';
            pop.dataset.dono = chave;
            pop.setAttribute('role', 'group');
            pop.setAttribute('aria-label', `Avaliar ${nomeProfissional}`);

            const titulo = document.createElement('p');
            titulo.textContent = `Avalie ${nomeProfissional}`;

            const linha = document.createElement('div');
            linha.className = 'avalEstrelas';

            const estrelas = [1, 2, 3, 4, 5].map((n) => {
                const estrela = document.createElement('button');
                estrela.type = 'button';
                estrela.className = 'avalEstrela';
                estrela.setAttribute('aria-label', `${n} ${n === 1 ? 'estrela' : 'estrelas'}`);
                estrela.innerHTML = '<i class="fa-solid fa-star" aria-hidden="true"></i>';
                estrela.addEventListener('mouseenter', () => destacar(n));
                estrela.addEventListener('click', () => {
                    salvarNota(chave, n);
                    pintar();
                    fecharAvaliacao();
                });
                linha.append(estrela);
                return estrela;
            });

            const destacar = (ate) => {
                estrelas.forEach((estrela, i) => estrela.classList.toggle('cheia', i < ate));
            };
            linha.addEventListener('mouseleave', () => destacar(notaAtual));
            destacar(notaAtual);

            pop.append(titulo, linha);

            if (notaAtual > 0) {
                const remover = document.createElement('button');
                remover.type = 'button';
                remover.className = 'avalRemover';
                remover.textContent = 'Remover avaliação';
                remover.addEventListener('click', () => {
                    salvarNota(chave, 0);
                    pintar();
                    fecharAvaliacao();
                });
                pop.append(remover);
            }

            document.body.append(pop);
            popoverAberto = pop;

            const r = botao.getBoundingClientRect();
            const largura = pop.offsetWidth;
            const altura = pop.offsetHeight;
            const esquerda = Math.min(Math.max(8, r.left + r.width / 2 - largura / 2), window.innerWidth - largura - 8);
            let topo = r.top - altura - 8;
            if (topo < 8) topo = r.bottom + 8;
            pop.style.left = `${esquerda}px`;
            pop.style.top = `${topo}px`;

            estrelas[Math.max(0, notaAtual - 1)].focus({ preventScroll: true });
        });
    }

    function abrirImagem(img) {
        const janela = document.createElement('dialog');
        janela.className = 'janelaImagem';
        const copia = document.createElement('img');
        copia.src = img.src;
        copia.alt = img.alt;

        Object.assign(janela.style, {
            position: 'fixed', inset: '0', margin: '0',
            width: '100%', height: '100%', maxWidth: 'none', maxHeight: 'none',
            minWidth: '0', minHeight: '0', padding: '0', border: 'none',
            outline: 'none', background: 'transparent', boxShadow: 'none',
            overflow: 'hidden', cursor: 'zoom-out'
        });

        const centro = document.createElement('div');
        Object.assign(centro.style, {
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            width: '100%', height: '100%'
        });

        Object.assign(copia.style, {
            display: 'block', width: 'auto', height: 'auto',
            minWidth: '0', minHeight: '0', maxWidth: 'min(94vw, 620px)', maxHeight: '82vh',
            margin: '0', padding: '0', border: '6px solid #FFFFFF',
            borderRadius: '14px', background: '#FFFFFF', boxSizing: 'border-box',
            boxShadow: '0 10px 40px rgba(0, 0, 0, 0.45)', objectFit: 'contain'
        });

        centro.append(copia);
        janela.append(centro);
        janela.addEventListener('click', () => janela.close());
        janela.addEventListener('close', () => janela.remove());
        document.body.append(janela);
        janela.showModal();
    }

    function criarComentarios(card, post) {
        const lista = [
            { autor: 'Fernanda Zappolino', foto: 'img/foto-1.svg', texto: 'Ótimo trabalho!', tempo: '2 h' },
            { autor: 'Carlos Mendes', foto: 'img/foto-2.svg', texto: 'Recomendo demais.', tempo: '1 h' }
        ];

        function abrir() {
            const janela = document.createElement('dialog');
            janela.className = 'janelaComentarios';
            janela.innerHTML = `
                <div class="comentMidia"><img alt=""></div>
                <div class="comentLateral">
                    <header class="comentTopo">
                        <img alt="">
                        <div>
                            <strong></strong>
                            <span></span>
                        </div>
                        <button type="button" class="comentFechar" aria-label="Fechar comentários">
                            <i class="fa-solid fa-xmark" aria-hidden="true"></i>
                        </button>
                    </header>
                    <ul class="comentLista"></ul>
                    <div class="comentRodape">
                        <input type="text" placeholder="Adicione um comentário..." aria-label="Adicione um comentário" maxlength="300">
                        <button type="button" disabled>Publicar</button>
                    </div>
                </div>`;

            const midia = $('.comentMidia img', janela);
            midia.src = post.imagem;
            midia.alt = post.alt;

            const fotoTopo = $('.comentTopo > img', janela);
            fotoTopo.src = post.foto;
            fotoTopo.alt = `Foto de ${post.nome}`;
            $('.comentTopo strong', janela).textContent = post.nome;
            $('.comentTopo span', janela).textContent = post.profissao;

            const ul = $('.comentLista', janela);
            const campo = $('.comentRodape input', janela);
            const botao = $('.comentRodape button', janela);

            const adicionar = (c) => {
                const li = document.createElement('li');
                li.className = 'comentItem';

                const avatar = document.createElement('img');
                avatar.src = c.foto;
                avatar.alt = '';

                const corpo = document.createElement('div');
                corpo.className = 'comentCorpo';

                const texto = document.createElement('p');
                const autor = document.createElement('strong');
                autor.textContent = c.autor;
                texto.append(autor, ' ' + c.texto);
                corpo.append(texto);

                if (c.tempo) {
                    const tempo = document.createElement('span');
                    tempo.textContent = c.tempo;
                    corpo.append(tempo);
                }

                li.append(avatar, corpo);

                if (!c.legenda) {
                    const like = document.createElement('button');
                    like.type = 'button';
                    like.className = 'comentLike';
                    like.setAttribute('aria-label', 'Curtir comentário');
                    like.setAttribute('aria-pressed', 'false');
                    like.innerHTML = '<i class="fa-regular fa-heart" aria-hidden="true"></i>';
                    like.addEventListener('click', () => {
                        const ativo = like.classList.toggle('ativo');
                        const icone = $('i', like);
                        icone.classList.toggle('fa-solid', ativo);
                        icone.classList.toggle('fa-regular', !ativo);
                        like.setAttribute('aria-pressed', ativo);
                    });
                    li.append(like);
                }

                ul.append(li);
            };

            adicionar({ autor: post.nome, foto: post.foto, texto: post.descricao, legenda: true });
            lista.forEach(adicionar);

            const publicar = () => {
                const texto = campo.value.trim();
                if (!texto) return;
                const novo = {
                    autor: 'Você',
                    foto: $('#fotoPerfil')?.getAttribute('src') || 'img/icon-login.png',
                    texto,
                    tempo: 'agora'
                };
                lista.push(novo);
                adicionar(novo);
                campo.value = '';
                botao.disabled = true;
                ul.scrollTop = ul.scrollHeight;
            };

            campo.addEventListener('input', () => { botao.disabled = !campo.value.trim(); });
            campo.addEventListener('keydown', (e) => { if (e.key === 'Enter') publicar(); });
            botao.addEventListener('click', publicar);

            $('.comentFechar', janela).addEventListener('click', () => janela.close());
            janela.addEventListener('click', (e) => { if (e.target === janela) janela.close(); });
            janela.addEventListener('close', () => janela.remove());

            document.body.append(janela);
            janela.showModal();
            campo.focus();
        }

        return { abrir };
    }

    criarEstilosAvaliacao();

    $$('.cardPost').forEach((card, indice) => {
        const autor = Autores
            ? Autores.autorDoPost(card.dataset.postId, $('.perfiDadosCard h2', card)?.textContent)
            : null;
        if (autor) card.dataset.autorId = autor.id;

        const seguirCard = $('.seguirCard', card);
        if (autor && seguirCard) {
            if (lerSeguindo().includes(autor.id)) {
                seguirCard.classList.add('seguindo');
                seguirCard.textContent = 'Seguindo';
            }
            seguirCard.addEventListener('click', () => {
                salvarSeguindo(autor.id, seguirCard.classList.contains('seguindo'));
            });
        }

        const foto = $('.perfilCard > img', card);
        const nome = $('.perfiDadosCard h2', card);
        const [profissao, local] = $$('.detalhesPerfil p', card);
        const imagem = $(':scope > img', card);
        const curtir = $('.btnCurtir', card);

        const comentarios = criarComentarios(card, {
            nome: nome?.textContent.trim() || '',
            profissao: profissao?.textContent.trim() || '',
            foto: foto?.getAttribute('src') || '',
            imagem: imagem?.src || '',
            alt: imagem?.alt || '',
            descricao: $('.descricaoPost', card)?.textContent.trim() || ''
        });

        configurarAvaliacao(card, autor ? autor.id : (card.dataset.postId || `post-${indice}`), nome?.textContent.trim() || '');

        const ir = (pagina) => {
            const dados = new URLSearchParams({
                nome: nome?.textContent.trim() || '',
                profissao: profissao?.textContent.trim() || '',
                local: local?.textContent.trim() || '',
                foto: foto?.getAttribute('src') || ''
            });
            if (autor) dados.set('id', autor.id);
            window.location.href = `${pagina}?${dados}`;
        };

        const irParaPerfil = () => {
            if (autor) window.location.href = Autores.urlPerfil(autor.id, foto?.getAttribute('src'), nome?.textContent.trim());
            else ir(ROTAS.PERFIL);
        };

        curtir?.addEventListener('click', () => marcar(curtir, !curtir.classList.contains('ativo')));
        $('.btnComentario', card)?.addEventListener('click', comentarios.abrir);
        $('.btnChat', card)?.addEventListener('click', () => ir(ROTAS.CHAT));
        $('.btnOrcamento', card)?.addEventListener('click', () => ir(ROTAS.ORCAMENTO));

        [foto, nome].filter(Boolean).forEach((el) => {
            el.classList.add('abrePerfil');
            el.tabIndex = 0;
            el.setAttribute('role', 'link');
            el.addEventListener('click', irParaPerfil);
            el.addEventListener('keydown', (e) => { if (e.key === 'Enter') irParaPerfil(); });
        });

        if (imagem) {
            let espera;
            imagem.addEventListener('click', (e) => {
                clearTimeout(espera);
                if (e.detail === 1) espera = setTimeout(() => abrirImagem(imagem), 300);
            });

            card.addEventListener('dblclick', (e) => {
                if (e.target.closest('button, input, .abrePerfil, .popoverAvaliacao')) return;
                clearTimeout(espera);
                if (curtir) marcar(curtir, true);
                window.getSelection()?.removeAllRanges();
            });
        }
    });

    /* ---------- CARROSSEL DE FOTOS NOS POSTS ---------- */
    const PASTA_FOTOS = 'img/';
    const EXTENSAO_FOTOS = '.jfif';
    const FOTOS_EXTRAS = [
        { profissao: /eletric/, arquivos: ['foto2-post-eletricista'] },
        { profissao: /pint/, arquivos: ['foto2-post-pintor'] },
        { profissao: /pedreir/, arquivos: ['foto2-post-pedreira'] }
    ];

    function criarEstilosCarrossel() {
        if ($('#estiloCarrosselPost')) return;
        const estilo = document.createElement('style');
        estilo.id = 'estiloCarrosselPost';
        estilo.textContent = `
            .carrosselPost { position: relative; overflow: hidden; width: 100%; }
            .carrosselFaixa {
                display: flex; width: 100%; height: 100%;
                overflow-x: auto; overflow-y: hidden;
                scroll-snap-type: x mandatory; scrollbar-width: none;
                overscroll-behavior-x: contain; -webkit-overflow-scrolling: touch;
            }
            .carrosselFaixa::-webkit-scrollbar { display: none; }
            .carrosselFaixa:focus-visible { outline: 2px solid #F97316; outline-offset: -2px; }
            .carrosselFaixa .carrosselFoto {
                display: block; flex: 0 0 100%; width: 100%; height: 100%;
                max-width: none; margin: 0; border-radius: 0; object-fit: cover;
                scroll-snap-align: center; scroll-snap-stop: always;
                cursor: grab; -webkit-user-drag: none; user-select: none;
            }
            .carrosselFaixa.arrastando { scroll-snap-type: none; cursor: grabbing; }
            .carrosselFaixa.arrastando .carrosselFoto { cursor: grabbing; }
            .carrosselSeta {
                position: absolute; top: 50%; transform: translateY(-50%);
                display: flex; align-items: center; justify-content: center;
                width: 28px; height: 28px; padding: 0; border: none; border-radius: 50%;
                background: rgba(255, 255, 255, 0.88); color: #2E2E2E; font-size: 12px;
                box-shadow: 0 2px 8px rgba(0, 0, 0, 0.25); cursor: pointer;
            }
            .carrosselSeta.esq { left: 8px; }
            .carrosselSeta.dir { right: 8px; }
            .carrosselSeta[hidden] { display: none; }
            .carrosselContador {
                position: absolute; top: 10px; right: 10px; padding: 3px 9px;
                border-radius: 999px; background: rgba(0, 0, 0, 0.6); color: #FFFFFF;
                font-family: 'Roboto', 'Segoe UI', Arial, sans-serif;
                font-size: 12px; font-weight: 500; pointer-events: none;
            }
            .carrosselPontos {
                position: absolute; bottom: 10px; left: 50%; transform: translateX(-50%);
                display: flex; gap: 5px; pointer-events: none;
            }
            .carrosselPontos span {
                width: 6px; height: 6px; border-radius: 50%;
                background: rgba(255, 255, 255, 0.6); box-shadow: 0 0 3px rgba(0, 0, 0, 0.4);
            }
            .carrosselPontos span.ativo { background: #F97316; }
            .carrosselContador[hidden], .carrosselPontos[hidden] { display: none; }
            @media (prefers-reduced-motion: reduce) { .carrosselFaixa { scroll-behavior: auto; } }
        `;
        document.head.appendChild(estilo);
    }

    const montarSrcFoto = (nome) => {
        if (nome.includes('/')) return nome;
        return PASTA_FOTOS + (/\.\w+$/.test(nome) ? nome : nome + EXTENSAO_FOTOS);
    };

    function montarCarrossel(card) {
        const imagem = $(':scope > img', card);
        if (!imagem) return;

        let arquivos = [];
        if (card.dataset.fotos) {
            arquivos = card.dataset.fotos.split(',').map((s) => s.trim()).filter(Boolean);
        } else {
            const profissao = slug($$('.detalhesPerfil p', card)[0]?.textContent);
            const regra = FOTOS_EXTRAS.find((r) => r.profissao.test(profissao));
            if (regra) arquivos = regra.arquivos;
        }
        if (!arquivos.length) return;

        criarEstilosCarrossel();

        const montar = () => {
            const medida = imagem.getBoundingClientRect();
            const estilo = getComputedStyle(imagem);
            const proporcao = medida.width > 10 && medida.height > 10 ? medida.width / medida.height : 1;

            const carrossel = document.createElement('div');
            carrossel.className = 'carrosselPost';
            carrossel.style.aspectRatio = String(proporcao);
            carrossel.style.borderRadius = estilo.borderRadius;
            carrossel.style.margin = estilo.margin;

            const faixa = document.createElement('div');
            faixa.className = 'carrosselFaixa';
            faixa.tabIndex = 0;
            faixa.setAttribute('role', 'group');
            faixa.setAttribute('aria-roledescription', 'carrossel');
            faixa.setAttribute('aria-label', 'Fotos do post');

            imagem.before(carrossel);
            imagem.classList.add('carrosselFoto');
            imagem.draggable = false;
            faixa.append(imagem);
            carrossel.append(faixa);

            const contador = document.createElement('span');
            contador.className = 'carrosselContador';
            const pontos = document.createElement('div');
            pontos.className = 'carrosselPontos';
            pontos.setAttribute('aria-hidden', 'true');

            const seta = (lado, icone, rotulo) => {
                const b = document.createElement('button');
                b.type = 'button';
                b.className = `carrosselSeta ${lado}`;
                b.setAttribute('aria-label', rotulo);
                b.innerHTML = `<i class="fa-solid ${icone}" aria-hidden="true"></i>`;
                return b;
            };
            const anterior = seta('esq', 'fa-chevron-left', 'Foto anterior');
            const proxima = seta('dir', 'fa-chevron-right', 'Próxima foto');
            carrossel.append(contador, pontos, anterior, proxima);

            const fotos = () => Array.from($$('.carrosselFoto', faixa));

            const atualizar = () => {
                const lista = fotos();
                const total = lista.length;
                const indice = total ? Math.min(total - 1, Math.round(faixa.scrollLeft / (faixa.clientWidth || 1))) : 0;
                const varias = total > 1;

                contador.hidden = pontos.hidden = !varias;
                anterior.hidden = !varias || indice === 0;
                proxima.hidden = !varias || indice === total - 1;
                contador.textContent = `${indice + 1}/${total}`;

                if (pontos.children.length !== total) {
                    pontos.replaceChildren(...lista.map(() => document.createElement('span')));
                }
                Array.from(pontos.children).forEach((p, i) => p.classList.toggle('ativo', i === indice));
            };

            const ir = (passo) => faixa.scrollBy({ left: passo * faixa.clientWidth, behavior: 'smooth' });
            anterior.addEventListener('click', () => ir(-1));
            proxima.addEventListener('click', () => ir(1));
            faixa.addEventListener('scroll', atualizar, { passive: true });
            faixa.addEventListener('keydown', (e) => {
                if (e.key === 'ArrowLeft') { e.preventDefault(); ir(-1); }
                if (e.key === 'ArrowRight') { e.preventDefault(); ir(1); }
            });
            window.addEventListener('resize', atualizar);

            let arrastando = false;
            let moveu = false;
            let foiArrasto = false;
            let inicioX = 0;
            let inicioScroll = 0;

            faixa.addEventListener('pointerdown', (e) => {
                if (e.pointerType !== 'mouse' || e.button !== 0) return;
                arrastando = true;
                moveu = false;
                inicioX = e.clientX;
                inicioScroll = faixa.scrollLeft;
            });

            window.addEventListener('pointermove', (e) => {
                if (!arrastando) return;
                const dx = e.clientX - inicioX;
                if (!moveu && Math.abs(dx) > 5) {
                    moveu = true;
                    faixa.classList.add('arrastando');
                    window.getSelection()?.removeAllRanges();
                }
                if (moveu) faixa.scrollLeft = inicioScroll - dx;
            });

            const soltar = (e) => {
                if (!arrastando) return;
                arrastando = false;
                if (!moveu) return;

                foiArrasto = true;
                setTimeout(() => { foiArrasto = false; }, 0);

                const largura = faixa.clientWidth || 1;
                const total = fotos().length;
                const dx = e.clientX - inicioX;
                let indice = Math.round(inicioScroll / largura);
                if (Math.abs(dx) > largura * 0.15) indice += dx < 0 ? 1 : -1;
                indice = Math.max(0, Math.min(total - 1, indice));

                faixa.scrollTo({ left: indice * largura, behavior: 'smooth' });
                faixa.classList.remove('arrastando');
            };
            window.addEventListener('pointerup', soltar);
            window.addEventListener('pointercancel', soltar);

            faixa.addEventListener('click', (e) => {
                if (foiArrasto) {
                    e.stopPropagation();
                    e.preventDefault();
                }
            }, true);

            arquivos.forEach((nome, i) => {
                const extra = document.createElement('img');
                extra.className = 'carrosselFoto';
                extra.alt = `${imagem.alt || 'Foto do post'} (foto ${i + 2})`;
                extra.loading = 'lazy';
                extra.draggable = false;
                extra.addEventListener('error', () => { extra.remove(); atualizar(); });

                let espera;
                extra.addEventListener('click', (e) => {
                    clearTimeout(espera);
                    if (e.detail === 1) espera = setTimeout(() => abrirImagem(extra), 300);
                });
                extra.addEventListener('dblclick', () => clearTimeout(espera));

                extra.src = montarSrcFoto(nome);
                faixa.append(extra);
            });

            atualizar();
        };

        if (imagem.complete && imagem.naturalWidth) montar();
        else imagem.addEventListener('load', montar, { once: true });
    }

    $$('.cardPost').forEach(montarCarrossel);

    /* ---------- DESTAQUES DA SEMANA ---------- */
    (function montarDestaques() {
        const caixa = $('.destaqueSemana');
        const cards = Array.from($$('.cardPost'));
        if (!caixa || !cards.length) return;

        const areaSlides = $('.destaqueSlides', caixa);
        const areaPontos = $('.destaqueDots', caixa);
        const botaoPerfil = $('.btnDstSemana', caixa);
        if (!areaSlides || !areaPontos || !botaoPerfil) return;

        const INTERVALO = 7000;

        if (!$('#estiloDestaqueCarrossel')) {
            const estilo = document.createElement('style');
            estilo.id = 'estiloDestaqueCarrossel';
            estilo.textContent = `
                .destaqueSlides {
                    display: flex !important; flex-wrap: nowrap !important;
                    overflow: hidden !important; position: relative !important;
                    touch-action: pan-y; cursor: grab;
                    user-select: none; -webkit-user-select: none;
                }
                .destaqueSlides .destaqueSlide {
                    position: static !important; flex: 0 0 100% !important;
                    width: 100% !important; min-width: 100% !important;
                    opacity: 1 !important; visibility: visible !important;
                    transform: translateX(calc(var(--deslocamento, 0%) + var(--arrasto, 0px)));
                    transition: transform 0.6s ease !important;
                }
                .destaqueSlides img { -webkit-user-drag: none; }
                .destaqueSlides.arrastando { cursor: grabbing; }
                .destaqueSlides.arrastando .destaqueSlide { transition: none !important; }
                @media (prefers-reduced-motion: reduce) {
                    .destaqueSlides .destaqueSlide { transition: none !important; }
                }
            `;
            document.head.appendChild(estilo);
        }

        const NUMEROS = [
            { nota: '4,9', resposta: '2h', avaliacoes: 67 },
            { nota: '4,8', resposta: '1h', avaliacoes: 54 },
            { nota: '5,0', resposta: '3h', avaliacoes: 41 },
            { nota: '4,7', resposta: '2h', avaliacoes: 38 },
            { nota: '4,9', resposta: '1h', avaliacoes: 72 }
        ];

        const criar = (tag, classe, texto) => {
            const el = document.createElement(tag);
            if (classe) el.className = classe;
            if (texto !== undefined) el.textContent = texto;
            return el;
        };

        const destaques = cards.map((card, i) => {
            const nome = $('.perfiDadosCard h2', card)?.textContent.trim() || 'Profissional';
            const [profissao, local] = Array.from($$('.detalhesPerfil p', card));
            return {
                nome,
                profissao: profissao?.textContent.trim() || '',
                local: local?.textContent.trim() || '',
                foto: $('.perfilCard > img', card)?.getAttribute('src') || '',
                autor: Autores ? Autores.autorDoPost(card.dataset.postId, nome) : null,
                numeros: NUMEROS[i % NUMEROS.length]
            };
        });

        const slides = [];
        const pontos = [];

        const criarSlide = (d) => {
            const slide = criar('div', 'destaqueSlide');
            slide.setAttribute('aria-hidden', 'true');

            const pessoa = criar('div', 'pessoaDestaque');
            const foto = criar('img');
            foto.src = d.foto;
            foto.alt = `Foto de perfil de ${d.nome}`;
            foto.draggable = false;
            pessoa.append(foto, criar('h3', '', d.nome), criar('p', '', d.profissao), criar('p', '', d.local));

            const qualidades = criar('div', 'qualidades');
            const item = (classe, icone, valor, rotulo) => {
                const bloco = criar('div', `${classe} cards`);
                const i = criar('i', icone);
                i.setAttribute('aria-hidden', 'true');
                bloco.append(i, criar('p', '', valor), criar('span', '', rotulo));
                return bloco;
            };
            qualidades.append(
                item('card1', 'fa-solid fa-star', d.numeros.nota, 'Avaliação'),
                item('card2', 'fa-regular fa-clock', d.numeros.resposta, 'Resposta'),
                item('card3', 'fa-solid fa-helmet-safety', String(d.numeros.avaliacoes), 'Avaliações')
            );

            slide.append(pessoa, qualidades);
            return slide;
        };

        let atual = 0;
        let timer = null;
        let arrastandoBanner = false;

        const mostrar = (indice) => {
            atual = (indice + destaques.length) % destaques.length;
            areaSlides.style.setProperty('--deslocamento', `${-atual * 100}%`);
            slides.forEach((slide, i) => {
                slide.classList.toggle('ativo', i === atual);
                slide.setAttribute('aria-hidden', String(i !== atual));
            });
            pontos.forEach((ponto, i) => {
                ponto.classList.toggle('ativo', i === atual);
                ponto.setAttribute('aria-current', String(i === atual));
            });
        };

        const parar = () => clearInterval(timer);
        const iniciar = () => {
            parar();
            if (arrastandoBanner) return;
            const reduzirMovimento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
            if (destaques.length > 1 && !reduzirMovimento) {
                timer = setInterval(() => mostrar(atual + 1), INTERVALO);
            }
        };

        destaques.forEach((d, i) => {
            const slide = criarSlide(d);
            slides.push(slide);
            areaSlides.append(slide);

            const ponto = criar('button');
            ponto.type = 'button';
            ponto.setAttribute('aria-label', `Ver destaque: ${d.nome}`);
            ponto.addEventListener('click', () => { mostrar(i); iniciar(); });
            pontos.push(ponto);
            areaPontos.append(ponto);
        });

        botaoPerfil.addEventListener('click', () => {
            const d = destaques[atual];
            if (d.autor && Autores) {
                window.location.href = Autores.urlPerfil(d.autor.id, d.foto, d.nome);
                return;
            }
            const dadosUrl = new URLSearchParams({ nome: d.nome, profissao: d.profissao, local: d.local, foto: d.foto });
            window.location.href = `${ROTAS.PERFIL}?${dadosUrl}`;
        });

        let moveuBanner = false;
        let foiArrastoBanner = false;
        let inicioXBanner = 0;

        areaSlides.addEventListener('pointerdown', (e) => {
            if (e.pointerType === 'mouse' && e.button !== 0) return;
            if (destaques.length < 2) return;
            arrastandoBanner = true;
            moveuBanner = false;
            inicioXBanner = e.clientX;
            parar();
        });

        window.addEventListener('pointermove', (e) => {
            if (!arrastandoBanner) return;
            let dx = e.clientX - inicioXBanner;
            if (!moveuBanner && Math.abs(dx) > 5) {
                moveuBanner = true;
                areaSlides.classList.add('arrastando');
                window.getSelection()?.removeAllRanges();
            }
            if (!moveuBanner) return;

            if ((atual === 0 && dx > 0) || (atual === destaques.length - 1 && dx < 0)) dx *= 0.3;
            areaSlides.style.setProperty('--arrasto', `${dx}px`);
        });

        const soltarBanner = (e) => {
            if (!arrastandoBanner) return;
            arrastandoBanner = false;

            if (moveuBanner) {
                foiArrastoBanner = true;
                setTimeout(() => { foiArrastoBanner = false; }, 0);

                const dx = e.clientX - inicioXBanner;
                const largura = areaSlides.clientWidth || 1;
                let novo = atual;
                if (Math.abs(dx) > largura * 0.15) novo += dx < 0 ? 1 : -1;
                novo = Math.max(0, Math.min(destaques.length - 1, novo));

                areaSlides.classList.remove('arrastando');
                areaSlides.style.setProperty('--arrasto', '0px');
                mostrar(novo);
            }
            iniciar();
        };
        window.addEventListener('pointerup', soltarBanner);
        window.addEventListener('pointercancel', soltarBanner);

        areaSlides.addEventListener('click', (e) => {
            if (foiArrastoBanner) {
                e.stopPropagation();
                e.preventDefault();
            }
        }, true);

        caixa.addEventListener('mouseenter', parar);
        caixa.addEventListener('mouseleave', iniciar);
        caixa.addEventListener('focusin', parar);
        caixa.addEventListener('focusout', iniciar);

        mostrar(0);
        iniciar();
    })();

    /* ---------- PÁGINAS DE DESTINO (URL PARAMS) ---------- */
    const dados = new URLSearchParams(window.location.search);
    const pessoa = Object.fromEntries(dados);

    if ($('.cardPerfil') && Autores) {
        const conhecido = Autores.porId(pessoa.id);
        let base = conhecido
            || (pessoa.nome
                ? { nome: pessoa.nome, profissao: pessoa.profissao, localCard: pessoa.local }
                : Autores.padrao());

        if (conhecido && pessoa.nome) {
            const completo = pessoa.nome.trim();
            const mesmaPessoa = slug(completo).split('-')[0] === slug(conhecido.nome).split('-')[0];
            if (mesmaPessoa && completo.length > conhecido.nome.length) {
                base = { ...conhecido, nome: completo, usuario: slug(completo).replace(/-/g, '.') };
            }
        }
        montarPerfil(completarAutor(base), { foto: fotoSegura(pessoa.foto) });
    }

    if (!pessoa.nome) return;

    const trocarTexto = (seletor, texto) => {
        const el = $(seletor);
        if (el) el.textContent = texto;
    };
    const trocarFoto = (seletor) => {
        const img = $(seletor);
        if (!img) return;
        img.src = pessoa.foto;
        img.alt = `Foto de ${pessoa.nome}`;
    };

    const lista = $('.chat-container .lista-contatos');
    if (lista) {
        let contato = Array.from($$('.card-contato', lista))
            .find((li) => $('.nome-contato', li)?.textContent.trim() === pessoa.nome);

        if (!contato) {
            contato = document.createElement('li');
            contato.className = 'card-contato';
            contato.innerHTML = `
                <label for="ver-conversa" class="label-contato">
                    <img>
                    <div class="info-contato">
                        <h3 class="nome-contato"></h3>
                        <p class="prof-contato"><span class="profTexto"></span> <span class="localizacao-ctt"></span></p>
                    </div>
                    <span class="status-online"><i class="fa-solid fa-circle" aria-hidden="true"></i> Online</span>
                </label>`;
            $('img', contato).src = pessoa.foto;
            $('img', contato).alt = `Foto de ${pessoa.nome}`;
            $('.nome-contato', contato).textContent = pessoa.nome;
            $('.profTexto', contato).textContent = pessoa.profissao;
            $('.localizacao-ctt', contato).textContent = pessoa.local;
            lista.append(contato);
        }

        window.addEventListener('load', () => $('.label-contato', contato)?.click());
    }

    if ($('.card-profissional')) {
        trocarFoto('.foto-profissional');
        trocarTexto('.nome-certificado h2', pessoa.nome);
        trocarTexto('.especialidade', pessoa.profissao);
        const icone = $('.detalhes-profissionais .fa-location-dot');
        if (icone) icone.parentElement.replaceChildren(icone, ' ' + pessoa.local);
    }
})();

/* ==========================================
   BUSCA E FILTROS (SUB-CATEGORIA)
========================================== */
(() => {
    const $ = (id) => document.getElementById(id);
    const selProf = $("profissional");
    const selServ = $("servico");
    const selLocal = $("localEspecifico");
    const listaEl = $("resultados");

    if (!selProf || !selServ || !selLocal || !listaEl) return;

    const CATALOGO = {
        "Pintor": {
            areas: {
                "Pintura": [
                    "Pintura de paredes e tetos", "Pintura de portas e janelas", "Pintura de fachadas",
                    "Pintura de muros e portões", "Pintura de móveis", "Pintura de pisos"
                ],
                "Acabamento": ["Textura e grafiato", "Aplicação de papel de parede"],
                "Preparação de superfícies": ["Remoção de pintura antiga", "Preparação de paredes e correção de imperfeições"]
            },
            locais: ["Sala", "Quarto", "Cozinha", "Banheiro", "Fachada", "Muro", "Garagem"]
        },
        "Encanador": {
            areas: {
                "Instalações hidráulicas": [
                    "Instalação de torneiras e registros", "Instalação de vaso sanitário",
                    "Instalação de chuveiro e ducha", "Instalação de caixa d'água"
                ],
                "Reparos": ["Conserto de vazamentos", "Manutenção de tubulações"],
                "Desentupimento": ["Desentupimento de pias e ralos", "Desentupimento de esgoto"]
            },
            locais: ["Cozinha", "Banheiro", "Lavanderia", "Área externa", "Caixa d'água"]
        },
        "Eletricista": {
            areas: {
                "Instalação elétrica": [
                    "Instalação de tomadas e interruptores", "Instalação de chuveiro elétrico",
                    "Instalação de quadro de energia", "Instalação de campainha e interfone",
                    "Instalação de padrão de energia", "Instalação de aterramento",
                    "Instalação de tomadas para equipamentos específicos"
                ],
                "Iluminação": ["Instalação de luminárias e lustres", "Instalação de ventilador de teto"],
                "Manutenção": ["Troca de disjuntores", "Manutenção de fiação elétrica", "Identificação de curto-circuito"]
            },
            locais: ["Quarto", "Sala", "Cozinha", "Banheiro", "Garagem", "Quadro de energia"]
        },
        "Empreiteiro": {
            areas: {
                "Execução de obras": [
                    "Construção de casas e imóveis", "Construção de muros e paredes",
                    "Construção de lajes", "Construção de fundações", "Execução de acabamento"
                ],
                "Reformas": [
                    "Reforma completa de imóveis", "Reforma de cozinha e banheiro",
                    "Ampliação de ambientes", "Demolição e remoção de estruturas"
                ],
                "Coordenação de obras": ["Gerenciamento e acompanhamento de obra", "Contratação e coordenação de equipes"]
            },
            locais: ["Residência", "Comércio", "Terreno", "Imóvel em construção"]
        },
        "Arquiteto": {
            areas: {
                "Projetos de arquitetura": [
                    "Projeto arquitetônico residencial", "Projeto arquitetônico comercial",
                    "Projeto de reforma", "Projeto de ampliação", "Projeto de fachada", "Projeto de acessibilidade"
                ],
                "Interiores": ["Projeto de interiores", "Consultoria de decoração e layout"],
                "Planejamento de espaços": ["Planejamento de ambientes", "Acompanhamento de obra", "Regularização de imóveis"]
            },
            locais: ["Casa", "Apartamento", "Loja", "Escritório", "Terreno"]
        },
        "Engenheiro": {
            areas: {
                "Projetos técnicos": [
                    "Projeto estrutural", "Projeto elétrico", "Projeto hidráulico",
                    "Projeto de instalações de gás", "Cálculo estrutural"
                ],
                "Avaliações": ["Avaliação e inspeção de imóveis", "Laudo técnico", "Vistoria de imóvel"],
                "Acompanhamento de obras": ["Acompanhamento e fiscalização de obra", "Regularização de construção", "Consultoria técnica"]
            },
            locais: ["Residência", "Comércio", "Indústria", "Terreno", "Obra"]
        },
        "Marceneiro": {
            areas: {
                "Móveis planejados": [
                    "Fabricação de móveis planejados", "Montagem de móveis sob medida",
                    "Instalação de armários", "Instalação de painéis e prateleiras", "Instalação de bancadas de madeira"
                ],
                "Fabricação de peças em madeira": ["Fabricação de portas de madeira", "Acabamento e envernizamento de madeira"],
                "Reparo e restauração": ["Reparo de móveis", "Restauração de móveis", "Troca de dobradiças e corrediças"]
            },
            locais: ["Cozinha", "Quarto", "Sala", "Banheiro", "Escritório", "Loja"]
        },
        "Carpinteiro": {
            areas: {
                "Estruturas de madeira": [
                    "Instalação de estruturas de madeira", "Construção de pergolados",
                    "Construção de decks de madeira", "Construção de escadas de madeira",
                    "Construção de estruturas para obras", "Reparos em estruturas de madeira"
                ],
                "Telhados": ["Construção de telhados de madeira", "Reparo de telhados"],
                "Trabalhos de carpintaria": ["Instalação de forros de madeira", "Instalação de portas e batentes"]
            },
            locais: ["Telhado", "Quintal", "Varanda", "Garagem", "Obra", "Área externa"]
        },
        "Refrigeração e ar-condicionado": {
            areas: {
                "Instalação": [
                    "Instalação de ar-condicionado", "Instalação de ar-condicionado split",
                    "Instalação de ar-condicionado de janela", "Instalação de sistemas de refrigeração comercial"
                ],
                "Manutenção": ["Limpeza e higienização de ar-condicionado", "Manutenção preventiva", "Manutenção de câmaras frias"],
                "Reparo": [
                    "Conserto de ar-condicionado", "Recarga de fluido refrigerante, quando necessária",
                    "Conserto de geladeira e refrigerador", "Conserto de freezer"
                ]
            },
            locais: ["Quarto", "Sala", "Escritório", "Loja", "Cozinha comercial", "Indústria"]
        }
    };

    const LOCAIS = [
        { nome: "São Paulo", lat: -23.5505, lng: -46.6333 },
        { nome: "Vila Mariana", lat: -23.5890, lng: -46.6340 },
        { nome: "Pinheiros", lat: -23.5670, lng: -46.6910 },
        { nome: "Tatuapé", lat: -23.5400, lng: -46.5760 },
        { nome: "Moema", lat: -23.6010, lng: -46.6660 },
        { nome: "Santo André", lat: -23.6639, lng: -46.5383 },
        { nome: "Guarulhos", lat: -23.4543, lng: -46.5333 }
    ];

    const PROFISSIONAIS = [
        {
            id: 1, nome: "Carlos Silva", profissao: "Pintor",
            servicos: ["Pintura de paredes e tetos", "Pintura de portas e janelas", "Preparação de paredes e correção de imperfeições"],
            locais: ["Sala", "Quarto", "Cozinha", "Banheiro"],
            cidade: "São Paulo", bairro: "Vila Mariana", lat: -23.5890, lng: -46.6340, nota: 4.8, anos: 8,
            disponibilidade: ["hoje", "semana", "agendamento"],
            verificacoes: ["identidade", "certificacoes", "portfolio"],
            qualificacoes: ["formacao", "certificacoes", "registro", "documentacao"],
            portfolio: ["fotos", "videos", "trabalhos"]
        },
        {
            id: 2, nome: "Marcos Souza", profissao: "Pintor",
            servicos: ["Pintura de fachadas", "Pintura de muros e portões"],
            locais: ["Fachada", "Muro", "Garagem"],
            cidade: "São Paulo", bairro: "Tatuapé", lat: -23.5400, lng: -46.5760, nota: 4.2, anos: 3,
            disponibilidade: ["agendamento"],
            verificacoes: ["identidade", "portfolio"],
            qualificacoes: ["formacao"],
            portfolio: ["fotos", "trabalhos"]
        },
        {
            id: 3, nome: "Paulo Lima", profissao: "Pintor",
            servicos: ["Pintura de paredes e tetos", "Textura e grafiato", "Aplicação de papel de parede"],
            locais: ["Sala", "Quarto"],
            cidade: "Santo André", bairro: "Centro", lat: -23.6639, lng: -46.5383, nota: 4.6, anos: 6,
            disponibilidade: ["hoje", "semana", "agendamento"],
            verificacoes: ["certificacoes"],
            qualificacoes: ["certificacoes", "registro"],
            portfolio: []
        },
        {
            id: 4, nome: "Ana Ribeiro", profissao: "Arquiteto",
            servicos: ["Projeto de interiores", "Projeto arquitetônico residencial", "Consultoria de decoração e layout"],
            locais: ["Casa", "Apartamento", "Loja"],
            cidade: "São Paulo", bairro: "Pinheiros", lat: -23.5670, lng: -46.6910, nota: 5.0, anos: 12,
            disponibilidade: ["hoje", "semana"],
            verificacoes: ["identidade", "certificacoes", "portfolio"],
            qualificacoes: ["formacao", "certificacoes", "registro", "documentacao"],
            portfolio: ["fotos", "videos", "trabalhos"]
        },
        {
            id: 5, nome: "João Pereira", profissao: "Eletricista",
            servicos: ["Instalação de tomadas e interruptores", "Instalação de luminárias e lustres", "Troca de disjuntores"],
            locais: ["Sala", "Quarto", "Cozinha", "Quadro de energia"],
            cidade: "São Paulo", bairro: "Moema", lat: -23.6010, lng: -46.6660, nota: 4.4, anos: 5,
            disponibilidade: ["hoje", "semana"],
            verificacoes: ["identidade"],
            qualificacoes: ["registro", "documentacao"],
            portfolio: []
        },
        {
            id: 6, nome: "Rita Alves", profissao: "Marceneiro",
            servicos: ["Fabricação de móveis planejados", "Instalação de armários", "Reparo de móveis"],
            locais: ["Cozinha", "Quarto", "Sala"],
            cidade: "Guarulhos", bairro: "Centro", lat: -23.4543, lng: -46.5333, nota: 4.7, anos: 9,
            disponibilidade: ["agendamento"],
            verificacoes: ["identidade", "certificacoes", "portfolio"],
            qualificacoes: ["formacao", "certificacoes"],
            portfolio: ["fotos", "trabalhos"]
        },
        {
            id: 7, nome: "Lucas Prado", profissao: "Refrigeração e ar-condicionado",
            servicos: ["Instalação de ar-condicionado", "Limpeza e higienização de ar-condicionado", "Instalação de ar-condicionado split"],
            locais: ["Quarto", "Sala", "Escritório"],
            cidade: "São Paulo", bairro: "Pinheiros", lat: -23.5670, lng: -46.6910, nota: 3.6, anos: 1,
            disponibilidade: ["semana"],
            verificacoes: [],
            qualificacoes: [],
            portfolio: ["fotos"]
        },
        {
            id: 8, nome: "Renata Dias", profissao: "Engenheiro",
            servicos: ["Laudo técnico", "Vistoria de imóvel", "Projeto estrutural"],
            locais: ["Residência", "Comércio", "Obra"],
            cidade: "São Paulo", bairro: "Moema", lat: -23.6010, lng: -46.6660, nota: 4.9, anos: 15,
            disponibilidade: ["hoje", "agendamento"],
            verificacoes: ["identidade", "certificacoes"],
            qualificacoes: ["formacao", "registro", "documentacao"],
            portfolio: ["fotos"]
        }
    ];

    const tem = (lista, valor) => lista.includes(valor);

    const FILTROS = {
        avaliacao: {
            titulo: "Avaliações",
            opcoes: [
                { valor: "3", rotulo: "3 Estrelas ou mais" },
                { valor: "4", rotulo: "4 Estrelas ou mais" },
                { valor: "4.5", rotulo: "4,5 Estrelas ou mais" }
            ],
            testa: (p, v) => p.nota >= Number(v)
        },
        experiencia: {
            titulo: "Experiência",
            opcoes: [
                { valor: "ate1", rotulo: "Até 1 ano" },
                { valor: "1a3", rotulo: "1 a 3 anos" },
                { valor: "3a5", rotulo: "3 a 5 anos" },
                { valor: "5mais", rotulo: "5 anos ou mais" }
            ],
            testa: (p, v) => ({
                ate1: p.anos <= 1,
                "1a3": p.anos > 1 && p.anos <= 3,
                "3a5": p.anos > 3 && p.anos < 5,
                "5mais": p.anos >= 5
            }[v])
        },
        disponibilidade: {
            titulo: "Disponibilidade",
            opcoes: [
                { valor: "hoje", rotulo: "Disponível hoje" },
                { valor: "semana", rotulo: "Disponível esta semana" },
                { valor: "agendamento", rotulo: "Aceita agendamento" }
            ],
            testa: (p, v) => tem(p.disponibilidade, v)
        },
        verificado: {
            titulo: "Perfil verificado",
            opcoes: [
                { valor: "identidade", rotulo: "Identidade verificada" },
                { valor: "certificacoes", rotulo: "Possui certificações" },
                { valor: "portfolio", rotulo: "Possui portfólio" }
            ],
            testa: (p, v) => tem(p.verificacoes, v)
        },
        qualificacoes: {
            titulo: "Qualificações e Credenciais",
            opcoes: [
                { valor: "formacao", rotulo: "Formação profissional" },
                { valor: "certificacoes", rotulo: "Certificações" },
                { valor: "registro", rotulo: "Registro profissional" },
                { valor: "documentacao", rotulo: "Documentação verificada" }
            ],
            testa: (p, v) => tem(p.qualificacoes, v)
        },
        portfolio: {
            titulo: "Portfólio",
            opcoes: [
                { valor: "fotos", rotulo: "Fotos" },
                { valor: "videos", rotulo: "Vídeos" },
                { valor: "trabalhos", rotulo: "Trabalhos anteriores" }
            ],
            testa: (p, v) => tem(p.portfolio, v)
        }
    };

    const inputEsp = $("especialista");
    const inputRegiao = $("regiao");
    const contagem = $("contagem");
    const vazioEl = $("vazio");
    const vazioMsg = $("vazioMsg");
    const raioBtn = $("raioBtn");
    const raioMenu = $("raioMenu");
    const raioTexto = $("raioTexto");
    const painel = $("painelFiltros");
    const botoesIcone = document.querySelectorAll(".legenda[data-filtro]");

    let raioKm = null;
    let selecionados = {};
    let painelAberto = null;

    const normalizar = (t) =>
        String(t || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();

    const escapar = (t) =>
        String(t).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

    function distanciaKm(a, b) {
        const R = 6371;
        const rad = (x) => (x * Math.PI) / 180;
        const dLat = rad(b.lat - a.lat);
        const dLng = rad(b.lng - a.lng);
        const h = Math.sin(dLat / 2) ** 2 + Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(dLng / 2) ** 2;
        return 2 * R * Math.asin(Math.sqrt(h));
    }

    function encontrarLocal(texto) {
        const t = normalizar(texto);
        if (!t) return null;
        return LOCAIS.find((l) => normalizar(l.nome) === t) ||
               LOCAIS.find((l) => normalizar(l.nome).includes(t)) || null;
    }

    function preencher(select, titulo, opcoes) {
        select.innerHTML = `<option value="">${titulo}</option>` +
            opcoes.map((o) => `<option value="${escapar(o)}">${escapar(o)}</option>`).join("");
    }

    function servicosDaProfissao(profissao) {
        return Object.values(CATALOGO[profissao].areas).flat();
    }

    function iniciarSelects() {
        preencher(selProf, "Profissional", Object.keys(CATALOGO));
        preencher(selServ, "Tipo de serviço", []);
        preencher(selLocal, "Local específico", []);
    }

    selProf.addEventListener("change", () => {
        const dados = CATALOGO[selProf.value];
        preencher(selServ, "Tipo de serviço", dados ? servicosDaProfissao(selProf.value) : []);
        preencher(selLocal, "Local específico", dados ? dados.locais : []);
        selServ.disabled = !dados;
        selLocal.disabled = !dados;
    });

    function atualizarBotoes() {
        botoesIcone.forEach((btn) => {
            const chave = btn.dataset.filtro;
            btn.classList.toggle("ativo", chave in selecionados);
            btn.classList.toggle("aberto", chave === painelAberto);
            btn.setAttribute("aria-expanded", String(chave === painelAberto));
        });
    }

    function fecharPainel() {
        if (!painel) return;
        painelAberto = null;
        painel.hidden = true;
        painel.innerHTML = "";
        atualizarBotoes();
    }

    function abrirPainel(chave) {
        if (!painel) return;
        if (painelAberto === chave) { fecharPainel(); return; }

        const f = FILTROS[chave];
        painelAberto = chave;
        painel.dataset.chave = chave;
        painel.innerHTML = `
            <h3>${f.titulo}</h3>
            <div class="opcoes">
                ${f.opcoes.map((o) => `
                    <label class="opcao">
                        <input type="radio" name="opcao-${chave}" value="${o.valor}"
                               ${selecionados[chave] === o.valor ? "checked" : ""}>
                        <span>${o.rotulo}</span>
                    </label>`).join("")}
            </div>
            <button type="button" class="limpar-opcao">Limpar seleção</button>`;
        painel.hidden = false;
        atualizarBotoes();
    }

    botoesIcone.forEach((btn) => btn.addEventListener("click", () => abrirPainel(btn.dataset.filtro)));

    painel?.addEventListener("change", (e) => {
        if (e.target.type !== "radio") return;
        selecionados[painel.dataset.chave] = e.target.value;
        atualizarBotoes();
    });

    painel?.addEventListener("click", (e) => {
        if (!e.target.classList.contains("limpar-opcao")) return;
        delete selecionados[painel.dataset.chave];
        painel.querySelectorAll("input[type=radio]").forEach((r) => (r.checked = false));
        atualizarBotoes();
    });

    function cardHTML(p) {
        const iniciais = p.nome.split(" ").map((n) => n[0]).slice(0, 2).join("");
        const dist = p.distancia !== null ? ` · a ${p.distancia.toFixed(1).replace(".", ",")} km` : "";
        const selos = [
            tem(p.verificacoes, "identidade") ? '<i class="fa-regular fa-circle-check" title="Identidade verificada"></i>' : "",
            p.qualificacoes.length ? '<i class="fa-solid fa-graduation-cap" title="Qualificações"></i>' : "",
            p.portfolio.length ? '<i class="fa-regular fa-image" title="Portfólio"></i>' : ""
        ].join("");
        const disp = tem(p.disponibilidade, "hoje") ? "Disponível hoje"
            : tem(p.disponibilidade, "semana") ? "Disponível esta semana"
            : "Aceita agendamento";
        const extras = p.servicos.length > 1 ? ` +${p.servicos.length - 1}` : "";

        return `
            <a class="card-prof" href="profissional.html?id=${p.id}">
                <div class="avatar">${escapar(iniciais)}</div>
                <h3>${escapar(p.nome)}</h3>
                <p>${escapar(p.profissao)} · ${escapar(p.servicos[0])}${extras}</p>
                <p class="nota"><i class="fa-solid fa-star"></i> ${p.nota.toFixed(1).replace(".", ",")} · ${p.anos} ${p.anos === 1 ? "ano" : "anos"}</p>
                <p><i class="fa-solid fa-location-dot"></i> ${escapar(p.bairro)}, ${escapar(p.cidade)}${dist}</p>
                <p>${disp}</p>
                <div class="selos">${selos}</div>
            </a>`;
    }

    function mostrar(lista, mensagem) {
        if (contagem) contagem.textContent = `${lista.length} Profissional(ais) encontrados`;
        listaEl.innerHTML = lista.map(cardHTML).join("");
        listaEl.hidden = lista.length === 0;
        if (vazioEl) vazioEl.hidden = lista.length > 0;
        if (vazioMsg) vazioMsg.textContent = mensagem;
    }

    function buscar() {
        const termo = normalizar(inputEsp?.value);
        const regiaoTxt = normalizar(inputRegiao?.value);
        const centro = encontrarLocal(inputRegiao?.value);

        let mensagem = "Tente ajustar a busca ou o filtro";
        if (regiaoTxt && raioKm && !centro) {
            mensagem = "Não encontramos essa cidade ou bairro para calcular o raio";
        }

        const resultado = PROFISSIONAIS
            .map((p) => ({ ...p, distancia: centro ? distanciaKm(centro, p) : null }))
            .filter((p) => {
                const textoDoProfissional = `${p.nome} ${p.profissao} ${p.servicos.join(" ")}`;
                if (termo && !normalizar(textoDoProfissional).includes(termo)) return false;

                if (regiaoTxt) {
                    if (raioKm) {
                        if (!centro || p.distancia > raioKm) return false;
                    } else if (!normalizar(`${p.cidade} ${p.bairro}`).includes(regiaoTxt)) {
                        return false;
                    }
                }

                if (selProf.value && p.profissao !== selProf.value) return false;
                if (selServ.value && !tem(p.servicos, selServ.value)) return false;
                if (selLocal.value && !tem(p.locais, selLocal.value)) return false;

                for (const [chave, valor] of Object.entries(selecionados)) {
                    if (!FILTROS[chave].testa(p, valor)) return false;
                }
                return true;
            })
            .sort((a, b) => (a.distancia !== null && b.distancia !== null)
                ? a.distancia - b.distancia
                : b.nota - a.nota);

        mostrar(resultado, mensagem);
    }

    raioBtn?.addEventListener("click", (e) => {
        e.stopPropagation();
        if (!raioMenu) return;
        const abrir = raioMenu.hidden;
        raioMenu.hidden = !abrir;
        raioBtn.setAttribute("aria-expanded", String(abrir));
    });

    raioMenu?.addEventListener("click", (e) => {
        const botao = e.target.closest("button[data-raio]");
        if (!botao) return;
        raioKm = botao.dataset.raio ? Number(botao.dataset.raio) : null;
        if (raioTexto) raioTexto.textContent = raioKm ? `Raio: ${raioKm} km` : "Raio de distância";
        raioMenu.hidden = true;
        raioBtn?.setAttribute("aria-expanded", "false");
        buscar();
    });

    document.addEventListener("click", () => {
        if (raioMenu) raioMenu.hidden = true;
        raioBtn?.setAttribute("aria-expanded", "false");
    });

    $("busca")?.addEventListener("click", buscar);
    $("filtrar")?.addEventListener("click", buscar);

    [inputEsp, inputRegiao].filter(Boolean).forEach((el) =>
        el.addEventListener("keydown", (e) => { if (e.key === "Enter") buscar(); })
    );

    $("limpar")?.addEventListener("click", () => {
        selProf.value = "";
        selProf.dispatchEvent(new Event("change"));
        selecionados = {};
        fecharPainel();
        buscar();
    });

    function lerParametros() {
        const params = new URLSearchParams(window.location.search);

        const prof = params.get("profissional");
        if (prof && CATALOGO[prof]) {
            selProf.value = prof;
            selProf.dispatchEvent(new Event("change"));

            const servico = params.get("servico");
            if (servico && servicosDaProfissao(prof).includes(servico)) selServ.value = servico;

            const local = params.get("local");
            if (local && CATALOGO[prof].locais.includes(local)) selLocal.value = local;
        }
        if (params.get("q") && inputEsp) inputEsp.value = params.get("q");
        if (params.get("regiao") && inputRegiao) inputRegiao.value = params.get("regiao");
    }

    iniciarSelects();
    lerParametros();
    buscar();
})();