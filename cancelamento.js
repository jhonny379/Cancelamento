document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('cancelamentoForm');
    const loadingOverlay = document.getElementById('loadingOverlay');
    const successOverlay = document.getElementById('successOverlay');
    const appContainer = document.querySelector('.app-container');
    
    // Animação de entrada do aplicativo
    setTimeout(() => {
        appContainer.classList.add('loaded');
    }, 100);
    
    // Máscara para CPF
    const cpfInput = document.getElementById('cpf');
    cpfInput.addEventListener('input', function(e) {
        let value = e.target.value.replace(/\D/g, '');
        if (value.length > 11) {
            value = value.substring(0, 11);
        }
        
        if (value.length > 9) {
            value = value.replace(/^(\d{3})(\d{3})(\d{3})(\d{2})$/, "$1.$2.$3-$4");
        } else if (value.length > 6) {
            value = value.replace(/^(\d{3})(\d{3})(\d{1,3})$/, "$1.$2.$3");
        } else if (value.length > 3) {
            value = value.replace(/^(\d{3})(\d{1,3})$/, "$1.$2");
        }
        
        e.target.value = value;
    });
    
    // Máscara para número do cartão
    const cartaoInput = document.getElementById('numeroCartao');
    cartaoInput.addEventListener('input', function(e) {
        let value = e.target.value.replace(/\D/g, '');
        if (value.length > 16) {
            value = value.substring(0, 16);
        }
        
        // Formato: XXXX XXXX XXXX XXXX
        if (value.length > 0) {
            value = value.match(/.{1,4}/g).join(' ');
        }
        
        e.target.value = value;
    });
    
    // Validação do formulário
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Validar CPF
        const cpf = cpfInput.value.replace(/\D/g, '');
        if (cpf.length !== 11 || !validarCPF(cpf)) {
            alert('Por favor, insira um CPF válido.');
            cpfInput.focus();
            return;
        }
        
        // Validar número do cartão
        const numeroCartao = cartaoInput.value.replace(/\D/g, '');
        if (numeroCartao.length !== 16 || !validarCartao(numeroCartao)) {
            alert('Por favor, insira um número de cartão válido.');
            cartaoInput.focus();
            return;
        }
        
        // Mostrar overlay de carregamento
        loadingOverlay.classList.add('active');
        
        // Simular processamento do servidor
        setTimeout(function() {
            // Esconder overlay de carregamento
            loadingOverlay.classList.remove('active');
            
            // Mostrar overlay de sucesso
            successOverlay.classList.add('active');
        }, 2000);
    });
    
    // Função para validar CPF
    function validarCPF(cpf) {
        // Elimina CPFs inválidos conhecidos
        if (cpf.length !== 11 || 
            cpf === "00000000000" || 
            cpf === "11111111111" || 
            cpf === "22222222222" || 
            cpf === "33333333333" || 
            cpf === "44444444444" || 
            cpf === "55555555555" || 
            cpf === "66666666666" || 
            cpf === "77777777777" || 
            cpf === "88888888888" || 
            cpf === "99999999999") {
            return false;
        }
        
        // Valida 1o dígito
        let add = 0;
        for (let i = 0; i < 9; i++) {
            add += parseInt(cpf.charAt(i)) * (10 - i);
        }
        let rev = 11 - (add % 11);
        if (rev === 10 || rev === 11) {
            rev = 0;
        }
        if (rev !== parseInt(cpf.charAt(9))) {
            return false;
        }
        
        // Valida 2o dígito
        add = 0;
        for (let i = 0; i < 10; i++) {
            add += parseInt(cpf.charAt(i)) * (11 - i);
        }
        rev = 11 - (add % 11);
        if (rev === 10 || rev === 11) {
            rev = 0;
        }
        if (rev !== parseInt(cpf.charAt(10))) {
            return false;
        }
        
        return true;
    }
    
    // Função para validar número de cartão (algoritmo de Luhn)
    function validarCartao(numero) {
        let soma = 0;
        let dobro = false;
        
        // Percorre de trás para frente
        for (let i = numero.length - 1; i >= 0; i--) {
            let digito = parseInt(numero.charAt(i));
            
            if (dobro) {
                digito *= 2;
                if (digito > 9) {
                    digito -= 9;
                }
            }
            
            soma += digito;
            dobro = !dobro;
        }
        
        // Número válido se a soma for múltiplo de 10
        return (soma % 10) === 0;
    }
    
    // Efeito de label flutuante para os campos do formulário
    const formInputs = document.querySelectorAll('.form-group input, .form-group select, .form-group textarea');
    
    formInputs.forEach(input => {
        // Verificar estado inicial
        if (input.value.trim() !== '') {
            input.classList.add('has-value');
        }
        
        // Adicionar listeners
        input.addEventListener('focus', function() {
            this.classList.add('has-value');
        });
        
        input.addEventListener('blur', function() {
            if (this.value.trim() === '') {
                this.classList.remove('has-value');
            }
        });
        
        input.addEventListener('input', function() {
            if (this.value.trim() !== '') {
                this.classList.add('has-value');
            } else {
                this.classList.remove('has-value');
            }
        });
    });
    
    // Efeito de ripple nos botões de navegação
    const navItems = document.querySelectorAll('.nav-item');
    
    navItems.forEach(item => {
        item.addEventListener('click', function(e) {
            const ripple = this.querySelector('.ripple');
            
            // Remover classe active de todos os itens
            navItems.forEach(navItem => {
                navItem.classList.remove('active');
            });
            
            // Adicionar classe active ao item clicado
            this.classList.add('active');
            
            // Criar efeito ripple
            ripple.style.left = (e.offsetX) + 'px';
            ripple.style.top = (e.offsetY) + 'px';
            ripple.classList.add('animate');
            
            setTimeout(() => {
                ripple.classList.remove('animate');
            }, 500);
        });
    });
});