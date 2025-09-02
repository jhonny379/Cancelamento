document.addEventListener('DOMContentLoaded', function() {
    // Atualizar o relógio na barra de status
    updateClock();
    setInterval(updateClock, 60000);

    // Configurar máscaras para os campos
    setupInputMasks();

    // Configurar validação e envio do formulário
    setupFormSubmission();

    // Configurar botão OK na tela de sucesso
    document.getElementById('okButton').addEventListener('click', function() {
        document.getElementById('successOverlay').classList.remove('active');
        document.getElementById('cadastroForm').reset();
    });

    // Adicionar efeitos de hover nos itens de navegação
    setupNavBarEffects();

    // Adicionar animação inicial
    setTimeout(function() {
        document.querySelector('.app-container').classList.add('loaded');
    }, 300);
});

// Função para atualizar o relógio na barra de status
function updateClock() {
    const now = new Date();
    let hours = now.getHours();
    let minutes = now.getMinutes();
    
    // Formatar para sempre ter dois dígitos
    hours = hours < 10 ? '0' + hours : hours;
    minutes = minutes < 10 ? '0' + minutes : minutes;
    
    document.querySelector('.status-bar-time').textContent = `${hours}:${minutes}`;
}

// Configurar máscaras para os campos
function setupInputMasks() {
    // Máscara para CPF: 000.000.000-00
    const cpfInput = document.getElementById('cpf');
    cpfInput.addEventListener('input', function(e) {
        let value = e.target.value.replace(/\D/g, '');
        if (value.length > 11) {
            value = value.slice(0, 11);
        }
        
        if (value.length > 9) {
            value = value.replace(/^(\d{3})(\d{3})(\d{3})(\d{2}).*/, '$1.$2.$3-$4');
        } else if (value.length > 6) {
            value = value.replace(/^(\d{3})(\d{3})(\d{0,3}).*/, '$1.$2.$3');
        } else if (value.length > 3) {
            value = value.replace(/^(\d{3})(\d{0,3}).*/, '$1.$2');
        }
        
        e.target.value = value;
    });

    // Máscara para telefone: (00) 00000-0000
    const telefoneInput = document.getElementById('telefone');
    telefoneInput.addEventListener('input', function(e) {
        let value = e.target.value.replace(/\D/g, '');
        if (value.length > 11) {
            value = value.slice(0, 11);
        }
        
        if (value.length > 10) {
            value = value.replace(/^(\d{2})(\d{5})(\d{4}).*/, '($1) $2-$3');
        } else if (value.length > 6) {
            value = value.replace(/^(\d{2})(\d{4,5}).*/, '($1) $2');
        } else if (value.length > 2) {
            value = value.replace(/^(\d{2})(\d{0,5}).*/, '($1) $2');
        }
        
        e.target.value = value;
    });

    // Máscara para renda: R$ 0.000,00
    const rendaInput = document.getElementById('renda');
    rendaInput.addEventListener('input', function(e) {
        let value = e.target.value.replace(/\D/g, '');
        
        if (value === '') {
            e.target.value = '';
            return;
        }
        
        // Converter para centavos e depois formatar
        value = parseInt(value, 10) / 100;
        e.target.value = value.toLocaleString('pt-BR', {
            style: 'currency',
            currency: 'BRL'
        });
    });
}

// Configurar validação e envio do formulário
function setupFormSubmission() {
    const form = document.getElementById('cadastroForm');
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Validar formulário
        if (!validateForm()) {
            return;
        }
        
        // Mostrar overlay de carregamento
        document.getElementById('loadingOverlay').classList.add('active');
        
        // Simular envio de dados (em um caso real, aqui seria uma chamada AJAX)
        setTimeout(function() {
            // Esconder overlay de carregamento
            document.getElementById('loadingOverlay').classList.remove('active');
            
            // Mostrar mensagem de sucesso
            document.getElementById('successOverlay').classList.add('active');
            
            // Salvar dados no localStorage (simulando armazenamento)
            saveFormData();
        }, 2000);
    });
}

// Validar formulário
function validateForm() {
    const nome = document.getElementById('nome').value.trim();
    const cpf = document.getElementById('cpf').value.trim();
    const email = document.getElementById('email').value.trim();
    const telefone = document.getElementById('telefone').value.trim();
    const renda = document.getElementById('renda').value.trim();
    
    // Validar nome (pelo menos nome e sobrenome)
    if (nome.split(' ').filter(part => part.length > 0).length < 2) {
        alert('Por favor, informe seu nome completo.');
        return false;
    }
    
    // Validar CPF (formato básico)
    if (cpf.replace(/\D/g, '').length !== 11) {
        alert('Por favor, informe um CPF válido.');
        return false;
    }
    
    // Validar email (formato básico)
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        alert('Por favor, informe um e-mail válido.');
        return false;
    }
    
    // Validar telefone (formato básico)
    if (telefone.replace(/\D/g, '').length < 10) {
        alert('Por favor, informe um telefone válido.');
        return false;
    }
    
    // Validar renda (deve ter algum valor)
    if (renda === '') {
        alert('Por favor, informe sua renda mensal.');
        return false;
    }
    
    return true;
}

// Salvar dados do formulário
function saveFormData() {
    const formData = {
        nome: document.getElementById('nome').value.trim(),
        cpf: document.getElementById('cpf').value.trim(),
        email: document.getElementById('email').value.trim(),
        telefone: document.getElementById('telefone').value.trim(),
        renda: document.getElementById('renda').value.trim(),
        dataEnvio: new Date().toISOString()
    };
    
    // Salvar no localStorage
    try {
        const savedData = JSON.parse(localStorage.getItem('itauCadastros')) || [];
        savedData.push(formData);
        localStorage.setItem('itauCadastros', JSON.stringify(savedData));
        console.log('Dados salvos com sucesso:', formData);
    } catch (error) {
        console.error('Erro ao salvar dados:', error);
    }
}

// Configurar efeitos na barra de navegação
function setupNavBarEffects() {
    const navItems = document.querySelectorAll('.nav-item');
    
    navItems.forEach(item => {
        item.addEventListener('click', function(e) {
            // Remover classe active de todos os itens
            navItems.forEach(i => i.classList.remove('active'));
            
            // Criar efeito ripple
            const ripple = this.querySelector('.ripple');
            if (ripple) {
                ripple.style.left = (e.offsetX) + 'px';
                ripple.style.top = (e.offsetY) + 'px';
                ripple.classList.add('animate');
                
                setTimeout(() => {
                    ripple.classList.remove('animate');
                }, 500);
            }
            
            // Adicionar classe active ao item clicado
            this.classList.add('active');
        });
    });
}

// Adicionar efeito de foco nos inputs
document.querySelectorAll('input').forEach(input => {
    input.addEventListener('focus', function() {
        this.parentNode.querySelector('label').classList.add('active');
    });
    
    input.addEventListener('blur', function() {
        if (this.value === '') {
            this.parentNode.querySelector('label').classList.remove('active');
        }
    });
    
    // Verificar se o input já tem valor ao carregar a página
    if (input.value !== '') {
        input.parentNode.querySelector('label').classList.add('active');
    }
});