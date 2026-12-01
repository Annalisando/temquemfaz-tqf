
/* ==========================================
                CADASTRO
========================================== */

// Seleciona os tipos de conta
const tiposConta = document.querySelectorAll('input[name="tipoConta"]');

// Seleciona as seções adicionais
const dadosEmpresa = document.querySelector('#dadosEmpresa');
const dadosProfissional = document.querySelector('#dadosProfissional');

// Verifica se os elementos existem nesta página
if (tiposConta.length > 0 && dadosEmpresa && dadosProfissional) {

    // Guarda os campos que possuem required originalmente
    const camposCondicionais = document.querySelectorAll(
        '#dadosEmpresa input, #dadosProfissional input, #dadosEmpresa select, #dadosProfissional select'
    );

    camposCondicionais.forEach((campo) => {
        campo.dataset.required = campo.required;
    });

    // Mostra ou esconde os campos conforme o tipo de conta
    function atualizarCampos() {

        const tipoSelecionado = document.querySelector(
            'input[name="tipoConta"]:checked'
        );

        const tipo = tipoSelecionado ? tipoSelecionado.value : '';

        dadosEmpresa.hidden = tipo !== 'empresa';
        dadosProfissional.hidden = tipo !== 'profissional';

        camposCondicionais.forEach((campo) => {

            const pertenceEmpresa = dadosEmpresa.contains(campo);
            const pertenceProfissional = dadosProfissional.contains(campo);

            const campoVisivel =
                (tipo === 'empresa' && pertenceEmpresa) ||
                (tipo === 'profissional' && pertenceProfissional);

            campo.disabled = !campoVisivel;
            campo.required = campoVisivel && campo.dataset.required === 'true';

        });
    }

    tiposConta.forEach((radio) => {
        radio.addEventListener('change', atualizarCampos);
    });

    atualizarCampos();
}


// Cadastro apenas demonstrativo
const formCadastro = document.querySelector('#formCadastro');

if (formCadastro) {

    formCadastro.addEventListener('submit', (event) => {

        event.preventDefault();

        alert('Esta é uma demonstração! O cadastro ainda não está disponível.');

    });

}


/* ==========================================
                HOME
========================================== */

// Expande a barra lateral ao passar o mouse
const sidebar = document.querySelector('.asideEsquerda');

if (sidebar) {

    sidebar.addEventListener('mouseenter', () => {
        sidebar.classList.add('expandida');
    });

    sidebar.addEventListener('mouseleave', () => {
        sidebar.classList.remove('expandida');
    });

}


/* ==========================================
          LOGIN DEMONSTRATIVO
========================================== */

const formLogin = document.querySelector('#formLogin');

if (formLogin) {

    const emailLogin = document.querySelector('#txtEmailouTel');
    const senhaLogin = document.querySelector('#txtSenhaLogin');

    formLogin.addEventListener('submit', (event) => {

        event.preventDefault();

        // Credenciais fixas para a apresentação
        const emailCorreto = 'login@temquemfaz.com';
        const senhaCorreta = 'login123';

        if (
            emailLogin.value.trim() === emailCorreto &&
            senhaLogin.value === senhaCorreta
        ) {

            // Salva o estado de login
            localStorage.setItem('usuarioLogado', 'true');

            // Redireciona para a Home
            window.location.href = 'index.html';

        } else {

            alert('Email ou senha incorretos!');

        }

    });

}


/* ==========================================
             CONTROLE DE ACESSO
========================================== */

// Verifica se o usuário está logado
const usuarioLogado = localStorage.getItem('usuarioLogado') === 'true';

// Verifica se a página exige login
const paginaProtegida = document.body.dataset.protegida === 'true';

// Redireciona quem não está logado
if (paginaProtegida && !usuarioLogado) {

    window.location.href = 'login.html';

}


// Controla links e botões que exigem login
const areasExclusivas = document.querySelectorAll('[data-requer-login]');

areasExclusivas.forEach((area) => {

    area.addEventListener('click', (event) => {

        if (!usuarioLogado) {

            event.preventDefault();

            alert('Faça login para acessar esta área!');

            window.location.href = 'login.html';

        }

    });

});


// Atualiza o perfil na lateral da Home
const linkPerfil = document.querySelector('#linkPerfil');
const textoPerfil = document.querySelector('#textoPerfil');

if (linkPerfil && textoPerfil) {

    if (usuarioLogado) {

        linkPerfil.href = 'perfil.html';
        textoPerfil.textContent = 'Meu perfil';

    } else {

        linkPerfil.href = 'login.html';
        textoPerfil.textContent = 'Entrar';

    }

}


/* ==========================================
               SAIR DA CONTA
========================================== */

// Adicionaremos a função quando o botão de sair
// estiver presente em uma das páginas.
