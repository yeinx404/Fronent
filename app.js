const ApiService = {
    baseUrl: 'https://api.raritybanco.com/v1', 


    async login(username, password) {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                if (username === 'admin')
                    resolve({ role: 'admin', name: 'Admin Principal', token: 't1' });
                else if (username === 'worker')
                    resolve({ role: 'worker', name: 'Laura Gómez', token: 't2' });
                else if (username === 'cliente')
                    resolve({ role: 'client', name: 'Carlos Rodríguez', balance: 14580.50, account: 'XXXX-XXXX-9012', token: 't3' });
                else
                    reject(new Error("Credenciales inválidas"));
            }, 500);
        });
    },

    async getClientTransactions(token) {
        return new Promise(resolve => setTimeout(() => resolve([
            { id: 1, date: '14 Jun 2026', type: 'Ingreso', desc: 'Nómina', amount: 3500.00 },
            { id: 2, date: '12 Jun 2026', type: 'Egreso', desc: 'Tarjeta de Crédito', amount: -450.00 },
            { id: 3, date: '10 Jun 2026', type: 'Egreso', desc: 'Transferencia', amount: -120.00 }
        ]), 300));
    },

    async getWorkerRequests(token) {
        return new Promise(resolve => setTimeout(() => resolve([
            { id: 'R-001', client: 'María F.', type: 'Apertura', status: 'Pendiente' },
            { id: 'R-002', client: 'Empresa XYZ', type: 'Crédito', status: 'Revisión' }
        ]), 300));
    },

    async getAdminWorkers(token) {
        return new Promise(resolve => setTimeout(() => resolve([
            { id: 1, name: 'Laura Gómez', branch: 'Centro', role: 'Ejecutiva', status: 'Activo' },
            { id: 2, name: 'Pedro Sánchez', branch: 'Norte', role: 'Cajero', status: 'Activo' }
        ]), 300));
    }
};


const App = {

    state: {
        user: null 
    },

    ui: {},

    init() {
        this.ui = {
            views: document.querySelectorAll('.view-section'),
            nav: document.getElementById('main-nav'),
            roleBadge: document.getElementById('role-badge'),
            userName: document.getElementById('nav-user-name'),
            loginError: document.getElementById('login-error'),
            btnText: document.querySelector('#login-btn span')
        };
        this.showView('view-login');
    },

    showView(viewId) {
        this.ui.views.forEach(v => v.classList.remove('active'));
        document.getElementById(viewId).classList.add('active');

        if (viewId === 'view-login') {
            this.ui.nav.classList.add('hidden');
        } else {
            this.ui.nav.classList.remove('hidden');
        }
    },

    formatCurrency(amount) {
        return new Intl.NumberFormat('es-CO', {
            style: 'currency',
            currency: 'COP'
        }).format(amount);
    },

    async handleLogin(e) {
        e.preventDefault(); 

        const userVal = document.getElementById('login-username').value;
        const passVal = document.getElementById('login-password').value;
        const btn = document.getElementById('login-btn');
        this.ui.loginError.classList.add('hidden');
        this.ui.btnText.textContent = '...';
        btn.disabled = true;

        try {
            const user = await ApiService.login(userVal, passVal);
            this.state.user = user; 

            this.ui.userName.textContent = user.name;
            this.ui.roleBadge.textContent = user.role;

            if (user.role === 'client')      this.setupClientDashboard(user);
            else if (user.role === 'worker') this.setupWorkerDashboard(user);
            else if (user.role === 'admin')  this.setupAdminDashboard(user);

        } catch (error) {
            this.ui.loginError.textContent = 'Credenciales incorrectas';
            this.ui.loginError.classList.remove('hidden');
        } finally {
            this.ui.btnText.textContent = 'Ingresar';
            btn.disabled = false;
        }
    },

    logout() {
        this.state.user = null;
        document.getElementById('login-form').reset();
        this.showView('view-login');
    },

    async setupClientDashboard(user) {
        document.getElementById('client-balance').textContent = this.formatCurrency(user.balance);
        document.getElementById('client-account').textContent = user.account;
        this.showView('view-client');

        const tbody = document.getElementById('client-transactions');
        tbody.innerHTML = ''; 

        const txs = await ApiService.getClientTransactions(user.token);
        txs.forEach(tx => {
            const color = tx.amount > 0 ? 'text-espresso' : 'text-espresso/60';
            tbody.innerHTML += `
                <tr>
                    <td class="py-4 text-espresso/50 text-xs">${tx.date}</td>
                    <td class="py-4 font-medium text-espresso">${tx.desc}</td>
                    <td class="py-4 text-right ${color} font-mono">${this.formatCurrency(tx.amount)}</td>
                </tr>
            `;
        });
    },


    async setupWorkerDashboard(user) {
        this.showView('view-worker');

        const tbody = document.getElementById('worker-requests');
        tbody.innerHTML = '';

        const reqs = await ApiService.getWorkerRequests(user.token);
        reqs.forEach(req => {
            tbody.innerHTML += `
                <tr>
                    <td class="py-4 text-espresso/50 font-mono text-xs">${req.id}</td>
                    <td class="py-4 font-medium text-espresso">${req.client}</td>
                    <td class="py-4 text-espresso/70">${req.type}</td>
                    <td class="py-4">
                        <span class="px-2 py-1 bg-crema-dark text-[10px] uppercase rounded tracking-wider">
                            ${req.status}
                        </span>
                    </td>
                    <td class="py-4 text-right">
                        <button class="text-xs text-espresso hover:underline">Ver</button>
                    </td>
                </tr>
            `;
        });
    },

    async setupAdminDashboard(user) {
        this.showView('view-admin');

        const tbody = document.getElementById('admin-workers');
        tbody.innerHTML = '';

        const workers = await ApiService.getAdminWorkers(user.token);
        workers.forEach(w => {
            tbody.innerHTML += `
                <tr>
                    <td class="py-4 font-medium text-espresso">${w.name}</td>
                    <td class="py-4 text-espresso/70">${w.branch}</td>
                    <td class="py-4 text-espresso/70">${w.role}</td>
                    <td class="py-4">
                        <span class="px-2 py-1 bg-crema-dark text-[10px] uppercase rounded tracking-wider">
                            ${w.status}
                        </span>
                    </td>
                </tr>
            `;
        });
    }
};

document.addEventListener('DOMContentLoaded', () => App.init());