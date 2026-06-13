// ==========================================
// Organizador Pro - API Service
// Serviço de comunicação com o backend
// ==========================================

const API = {
    baseUrl: '/api',
    token: localStorage.getItem('token'),
    
    // Headers padrão
    getHeaders() {
        const headers = { 'Content-Type': 'application/json' };
        if (this.token) {
            headers['Authorization'] = `Bearer ${this.token}`;
        }
        return headers;
    },
    
    // Requisição GET
    async get(endpoint) {
        try {
            const response = await fetch(`${this.baseUrl}${endpoint}`, {
                headers: this.getHeaders()
            });
            const data = await response.json();
            if (!response.ok) throw new Error(data.erro || 'Erro na requisição');
            return data;
        } catch (error) {
            throw error;
        }
    },
    
    // Requisição POST
    async post(endpoint, body) {
        try {
            const response = await fetch(`${this.baseUrl}${endpoint}`, {
                method: 'POST',
                headers: this.getHeaders(),
                body: JSON.stringify(body)
            });
            const data = await response.json();
            if (!response.ok) throw new Error(data.erro || 'Erro na requisição');
            return data;
        } catch (error) {
            throw error;
        }
    },
    
    // Requisição PUT
    async put(endpoint, body) {
        try {
            const response = await fetch(`${this.baseUrl}${endpoint}`, {
                method: 'PUT',
                headers: this.getHeaders(),
                body: JSON.stringify(body)
            });
            const data = await response.json();
            if (!response.ok) throw new Error(data.erro || 'Erro na requisição');
            return data;
        } catch (error) {
            throw error;
        }
    },
    
    // Requisição DELETE
    async delete(endpoint) {
        try {
            const response = await fetch(`${this.baseUrl}${endpoint}`, {
                method: 'DELETE',
                headers: this.getHeaders()
            });
            const data = await response.json();
            if (!response.ok) throw new Error(data.erro || 'Erro na requisição');
            return data;
        } catch (error) {
            throw error;
        }
    },
    
    // Requisição PATCH
    async patch(endpoint, body) {
        try {
            const response = await fetch(`${this.baseUrl}${endpoint}`, {
                method: 'PATCH',
                headers: this.getHeaders(),
                body: JSON.stringify(body)
            });
            const data = await response.json();
            if (!response.ok) throw new Error(data.erro || 'Erro na requisição');
            return data;
        } catch (error) {
            throw error;
        }
    },
    
    // Upload de arquivo
    async upload(endpoint, formData) {
        try {
            const headers = {};
            if (this.token) {
                headers['Authorization'] = `Bearer ${this.token}`;
            }
            const response = await fetch(`${this.baseUrl}${endpoint}`, {
                method: 'POST',
                headers,
                body: formData
            });
            const data = await response.json();
            if (!response.ok) throw new Error(data.erro || 'Erro no upload');
            return data;
        } catch (error) {
            throw error;
        }
    },
    
    // Login
    async login(email, senha) {
        const data = await this.post('/auth/login', { email, senha });
        this.token = data.token;
        localStorage.setItem('token', data.token);
        localStorage.setItem('usuario', JSON.stringify(data.usuario));
        return data;
    },
    
    // Cadastro
    async cadastrar(nome, email, senha) {
        const data = await this.post('/auth/cadastro', { nome, email, senha });
        this.token = data.token;
        localStorage.setItem('token', data.token);
        localStorage.setItem('usuario', JSON.stringify(data.usuario));
        return data;
    },
    
    // Logout
    logout() {
        this.token = null;
        localStorage.removeItem('token');
        localStorage.removeItem('usuario');
        window.location.href = '/';
    },
    
    // Verificar se está logado
    isLoggedIn() {
        return !!this.token;
    },
    
    // Obter dados do usuário
    getUsuario() {
        const usuario = localStorage.getItem('usuario');
        return usuario ? JSON.parse(usuario) : null;
    }
};

// ==========================================
// Toast notification system
// ==========================================
function showToast(mensagem, tipo = 'info') {
    const container = document.getElementById('toast-container') || criarToastContainer();
    
    const icons = {
        success: '✓',
        error: '✕',
        warning: '⚠',
        info: 'ℹ'
    };
    
    const toast = document.createElement('div');
    toast.className = `toast ${tipo}`;
    toast.innerHTML = `
        <span class="toast-icon">${icons[tipo] || 'ℹ'}</span>
        <span>${mensagem}</span>
        <button class="toast-close" onclick="this.parentElement.remove()">×</button>
    `;
    
    container.appendChild(toast);
    
    // Auto-remover após 4 segundos
    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateX(100%)';
        setTimeout(() => toast.remove(), 300);
    }, 4000);
}

function criarToastContainer() {
    const container = document.createElement('div');
    container.id = 'toast-container';
    container.className = 'toast-container';
    document.body.appendChild(container);
    return container;
}

// ==========================================
// Modal helper
// ==========================================
function abrirModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.add('active');
    }
}

function fecharModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.remove('active');
    }
}

// Fechar modal ao clicar fora
document.addEventListener('click', (e) => {
    if (e.target.classList.contains('modal-overlay')) {
        e.target.classList.remove('active');
    }
});

// ==========================================
// Loading helper
// ==========================================
function mostrarLoading() {
    const overlay = document.createElement('div');
    overlay.className = 'loading-overlay';
    overlay.id = 'loading-overlay';
    overlay.innerHTML = '<div class="loading-spinner"></div>';
    document.body.appendChild(overlay);
}

function esconderLoading() {
    const overlay = document.getElementById('loading-overlay');
    if (overlay) {
        overlay.remove();
    }
}

// ==========================================
// Formatação de data
// ==========================================
function formatarData(dataStr) {
    if (!dataStr) return '-';
    const data = new Date(dataStr + 'T12:00:00');
    return data.toLocaleDateString('pt-BR');
}

function formatarDataHora(dataStr) {
    if (!dataStr) return '-';
    const data = new Date(dataStr);
    return data.toLocaleString('pt-BR');
}

// ==========================================
// Verificar autenticação nas páginas protegidas
// ==========================================
function verificarAutenticacao() {
    if (!API.isLoggedIn()) {
        window.location.href = '/';
        return false;
    }
    return true;
}

// ==========================================
// Carregar sidebar
// ==========================================
function carregarSidebar() {
    const sidebar = document.querySelector('.sidebar');
    if (!sidebar) return;
    
    const usuario = API.getUsuario();
    const currentPage = window.location.pathname.replace('/', '') || 'index';
    
    // Navegação
    const navItems = sidebar.querySelectorAll('.nav-item');
    navItems.forEach(item => {
        const page = item.dataset.page;
        if (page === currentPage || (currentPage === 'index' && page === 'dashboard')) {
            item.classList.add('active');
        }
    });
    
    // Info do usuário
    const userInfo = sidebar.querySelector('.user-info-mini');
    if (userInfo && usuario) {
        const avatar = userInfo.querySelector('.user-avatar-mini');
        const name = userInfo.querySelector('.user-name-mini');
        
        if (avatar) {
            if (usuario.foto_perfil) {
                avatar.innerHTML = `<img src="${usuario.foto_perfil}" alt="${usuario.nome}">`;
            } else {
                avatar.textContent = usuario.nome.charAt(0).toUpperCase();
            }
        }
        if (name) {
            name.textContent = usuario.nome;
        }
    }
}

// ==========================================
// Inicialização
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
    // Criar container de toast
    criarToastContainer();
    
    // Carregar sidebar se existir
    carregarSidebar();
    
    // Sidebar toggle para mobile
    const sidebarToggle = document.querySelector('.sidebar-toggle');
    const sidebar = document.querySelector('.sidebar');
    
    if (sidebarToggle && sidebar) {
        sidebarToggle.addEventListener('click', () => {
            sidebar.classList.toggle('open');
        });
    }
    
    // Fechar sidebar ao clicar fora (mobile)
    document.addEventListener('click', (e) => {
        if (window.innerWidth <= 768) {
            if (!sidebar?.contains(e.target) && !sidebarToggle?.contains(e.target)) {
                sidebar?.classList.remove('open');
            }
        }
    });
});