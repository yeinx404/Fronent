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
                    resolve({ role: 'client', name: 'Carlos Rodríguez', balance: 14581000, account: 'XXXX-XXXX-9012', token: 't3' });
                else
                    reject(new Error("Credenciales inválidas"));
            }, 500);
        });
    },

    async getClientTransactions(token) {
        return new Promise(resolve => setTimeout(() => resolve([
            { id: 1, date: '14 Jun 2026', desc: 'Nómina', amount: 3500000 },
            { id: 2, date: '12 Jun 2026', desc: 'Tarjeta de Crédito', amount: -450000 },
            { id: 3, date: '10 Jun 2026', desc: 'Transferencia', amount: -120000 },
            { id: 4, date: '08 Jun 2026', desc: 'Supermercado', amount: -85000 },
            { id: 5, date: '05 Jun 2026', desc: 'Nómina', amount: 3500000 },
            { id: 6, date: '02 Jun 2026', desc: 'Servicios', amount: -180000 },
        ]), 500));
    },

    async getFinancialSummary(token) {
        return new Promise(resolve => setTimeout(() => resolve({
            income: 7000000,
            expenses: 2890000,
            saved: 4110000,
            incomeChange: 12,
            expensesChange: -8,
            savedChange: 5,
        }), 300));
    },

    async getActivityChart(token) {
        return new Promise(resolve => setTimeout(() => resolve([
            { month: 'Ene', amount: 1200000 },
            { month: 'Feb', amount: 2100000 },
            { month: 'Mar', amount: 1650000 },
            { month: 'Abr', amount: 3200000 },
            { month: 'May', amount: 2800000 },
            { month: 'Jun', amount: 4100000 },
        ]), 300));
    },

    async getCategoryExpenses(token) {
        return new Promise(resolve => setTimeout(() => resolve([
            { name: 'Alimentación', amount: 850000, max: 1500000, icon: 'ti-salad' },
            { name: 'Transporte', amount: 320000, max: 1500000, icon: 'ti-car' },
            { name: 'Servicios', amount: 480000, max: 1500000, icon: 'ti-bolt' },
            { name: 'Compras', amount: 620000, max: 1500000, icon: 'ti-shopping-bag' },
            { name: 'Entretenimiento', amount: 210000, max: 1500000, icon: 'ti-device-gamepad' },
        ]), 300));
    },

    async getSavingsGoals(token) {
        return new Promise(resolve => setTimeout(() => resolve([
            { name: 'Vacaciones', current: 1200000, goal: 3000000, icon: 'ti-plane' },
            { name: 'Fondo de emergencia', current: 4500000, goal: 5000000, icon: 'ti-shield' },
            { name: 'Laptop nueva', current: 800000, goal: 2500000, icon: 'ti-device-laptop' },
        ]), 300));
    },

    async getUpcomingPayments(token) {
        return new Promise(resolve => setTimeout(() => resolve([
            { name: 'Internet', date: '18 Jun 2026', amount: 89000, icon: 'ti-wifi' },
            { name: 'Arriendo', date: '01 Jul 2026', amount: 1200000, icon: 'ti-home' },
            { name: 'Seguro', date: '05 Jul 2026', amount: 145000, icon: 'ti-heart' },
        ]), 300));
    },

    async getInsights(token) {
        return new Promise(resolve => setTimeout(() => resolve([
            { icon: 'ti-trending-down', text: 'Este mes gastaste un 8% menos en transporte.' },
            { icon: 'ti-piggy-bank', text: 'Has ahorrado más que el mes pasado.' },
            { icon: 'ti-target', text: 'Vas por buen camino para cumplir tu meta de vacaciones.' },
        ]), 300));
    },

    async getWorkerRequests(token) {
        return new Promise(resolve => setTimeout(() => resolve([
            { id: 'R-001', client: 'María F.', type: 'Apertura de cuenta', status: 'Pendiente', priority: 'Alta', date: '14 Jun 2026', advisor: 'Laura G.' },
            { id: 'R-002', client: 'Empresa XYZ', type: 'Crédito empresarial', status: 'Revisión', priority: 'Alta', date: '13 Jun 2026', advisor: 'Laura G.' },
            { id: 'R-003', client: 'Pedro Ruiz', type: 'Tarjeta débito', status: 'Pendiente', priority: 'Media', date: '13 Jun 2026', advisor: 'Laura G.' },
            { id: 'R-004', client: 'Ana Torres', type: 'Crédito personal', status: 'Aprobada', priority: 'Baja', date: '12 Jun 2026', advisor: 'Laura G.' },
            { id: 'R-005', client: 'Constructora ABC', type: 'Apertura de cuenta', status: 'Revisión', priority: 'Media', date: '12 Jun 2026', advisor: 'Laura G.' },
        ]), 500));
    },

    async getAdminWorkers(token) {
        return new Promise(resolve => setTimeout(() => resolve([
            { id: 1, name: 'Laura Gómez', branch: 'Centro', role: 'Ejecutiva', status: 'Activo' },
            { id: 2, name: 'Pedro Sánchez', branch: 'Norte', role: 'Cajero', status: 'Activo' }
        ]), 500));
    }
};


const App = {

    state: { user: null },
    ui: {},

    init() {
        this.ui = {
            views: document.querySelectorAll('.view-section'),
            nav: document.getElementById('main-nav'),
            taskbar: document.getElementById('taskbar'),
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
            this.ui.taskbar.classList.add('opacity-0', 'pointer-events-none');
        } else {
            this.ui.nav.classList.remove('hidden');
            if (viewId === 'view-client') {
                this.ui.taskbar.classList.remove('opacity-0', 'pointer-events-none');
            } else {
                this.ui.taskbar.classList.add('opacity-0', 'pointer-events-none');
            }
        }
    },

    formatCurrency(amount) {
        return new Intl.NumberFormat('es-CO', {
            style: 'currency',
            currency: 'COP',
            minimumFractionDigits: 0,
            maximumFractionDigits: 0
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

    animateCounter(el, target, duration = 1500) {
        const start = performance.now();
        const tick = (now) => {
            const progress = Math.min((now - start) / duration, 1);
            const ease = 1 - Math.pow(1 - progress, 3);
            el.textContent = this.formatCurrency(Math.round(ease * target));
            if (progress < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
    },

    renderChart(data) {
        const max = Math.max(...data.map(d => d.amount));
        const bars = data.map((d, i) => {
            const pct = (d.amount / max) * 100;
            const isLast = i === data.length - 1;
            return `
                <div style="display:flex; flex-direction:column; align-items:center; gap:6px; flex:1;">
                    <span style="font-size:10px; color:#4E342E; font-weight:600; opacity:${isLast ? 1 : 0.6};">${this.formatCurrency(d.amount)}</span>
                    <div style="width:100%; background:#F3E8D6; border-radius:8px; height:100px; display:flex; align-items:flex-end; overflow:hidden;">
                        <div style="
                            width:100%;
                            height:${pct}%;
                            background: ${isLast
                                ? 'linear-gradient(180deg, #6D4C41 0%, #3E2723 100%)'
                                : 'linear-gradient(180deg, #8D6E63 0%, #4E342E 100%)'};
                            border-radius:8px;
                            opacity:${0.5 + (i / data.length) * 0.5};
                            transition: height 0.9s cubic-bezier(0.4,0,0.2,1) ${i * 0.08}s;
                        "></div>
                    </div>
                    <span style="font-size:10px; color:#888780;">${d.month}</span>
                </div>
            `;
        }).join('');
        document.getElementById('activity-chart').innerHTML = `
            <div style="display:flex; gap:10px; align-items:flex-end; height:160px; padding-top:0.5rem;">${bars}</div>
        `;
    },

    renderCategories(categories) {
        const el = document.getElementById('category-expenses');
        el.innerHTML = categories.map(c => {
            const pct = Math.round((c.amount / c.max) * 100);
            return `
                <div style="display:flex; flex-direction:column; gap:6px;">
                    <div style="display:flex; justify-content:space-between; align-items:center;">
                        <div style="display:flex; align-items:center; gap:8px;">
                            <i class="ti ${c.icon}" style="font-size:10px; color:#6D4C41;"></i>
                            <span style="font-size:9px; color:#4E342E; font-weight:500;">${c.name}</span>
                        </div>
                        <div style="display:flex; align-items:center; gap:8px;">
                            <span style="font-size:10px; padding:1px 7px; border-radius:99px; background:rgba(78,52,46,0.08); color:#6D4C41; font-weight:600;">${pct}%</span>
                            <span style="font-size:10px; color:#888780; font-weight:500;">${this.formatCurrency(c.amount)}</span>
                        </div>
                    </div>
                    <div style="background:#F3E8D6; border-radius:99px; height:5px; overflow:hidden;">
                        <div class="progress-bar" style="width:${pct}%;"></div>
                    </div>
                </div>
            `;
        }).join('');
    },

    renderGoals(goals) {
        const el = document.getElementById('savings-goals');
        el.innerHTML = goals.map(g => {
            const pct = Math.round((g.current / g.goal) * 100);
            return `
                <div style="display:flex; flex-direction:column; gap:6px;">
                    <div style="display:flex; justify-content:space-between; align-items:center;">
                        <div style="display:flex; align-items:center; gap:8px;">
                            <i class="ti ${g.icon}" style="font-size:10px; color:#6D4C41;"></i>
                            <span style="font-size:9px; color:#4E342E; font-weight:500;">${g.name}</span>
                        </div>
                        <span style="font-size:10px; padding:2px 8px; border-radius:99px; background:rgba(78,52,46,0.1); color:#4E342E; font-weight:700;">${pct}%</span>
                    </div>
                    <div style="background:rgba(78,52,46,0.1); border-radius:99px; height:5px; overflow:hidden;">
                        <div class="progress-bar" style="width:${pct}%;"></div>
                    </div>
                    <div style="display:flex; justify-content:space-between;">
                        <span style="font-size:9px; color:#888780;">${this.formatCurrency(g.current)}</span>
                        <span style="font-size:9px; color:#888780;">${this.formatCurrency(g.goal)}</span>
                    </div>
                </div>
            `;
        }).join('');
    },

    renderPayments(payments) {
        const el = document.getElementById('upcoming-payments');
        el.innerHTML = payments.map(p => `
            <div style="display:flex; align-items:center; gap:12px; padding:10px 0; border-bottom:1px solid rgba(78,52,46,0.06);">
                <div style="width:34px; height:34px; border-radius:50%; background:#F3E8D6; display:flex; align-items:center; justify-content:center; flex-shrink:0;">
                    <i class="ti ${p.icon}" style="font-size:10px; color:#6D4C41;"></i>
                </div>
                <div style="flex:1;">
                    <div style="font-size:9px; font-weight:500; color:#4E342E;">${p.name}</div>
                    <div style="font-size:9px; color:#888780;">${p.date}</div>
                </div>
                <span style="font-size:9px; font-weight:600; color:#4E342E;">${this.formatCurrency(p.amount)}</span>
            </div>
        `).join('');
    },

    renderInsights(insights) {
        const el = document.getElementById('insights');
        el.innerHTML = insights.map(i => `
            <div style="display:flex; align-items:flex-start; gap:10px; padding:10px 0; border-bottom:1px solid rgba(78,52,46,0.08);">
                <div style="width:30px; height:30px; border-radius:50%; background:rgba(78,52,46,0.1); display:flex; align-items:center; justify-content:center; flex-shrink:0; margin-top:1px;">
                    <i class="ti ${i.icon}" style="font-size:9px; color:#6D4C41;"></i>
                </div>
                <span style="font-size:9px; color:#4E342E; line-height:1.5;">${i.text}</span>
            </div>
        `).join('');
    },

    renderTransactions(txs) {
        const tbody = document.getElementById('client-transactions');
        const iconMap = {
            'Nómina': 'ti-briefcase',
            'Tarjeta de Crédito': 'ti-credit-card',
            'Transferencia': 'ti-transfer',
            'Supermercado': 'ti-shopping-cart',
            'Servicios': 'ti-bolt',
        };
        tbody.innerHTML = '';
        txs.forEach(tx => {
            const isPositive = tx.amount > 0;
            const icon = iconMap[tx.desc] || 'ti-circle';
            const amountColor = isPositive ? 'color:#2E7D52; font-weight:600;' : 'color:#888780;';
            const amountPrefix = isPositive ? '+' : '-';
            tbody.innerHTML += `
                <tr class="row-animate">
                    <td class="py-2.5">
                        <div style="display:flex; align-items:center; gap:10px;">
                            <div style="width:34px; height:34px; border-radius:50%; background:#F3E8D6; display:flex; align-items:center; justify-content:center; flex-shrink:0;">
                                <i class="ti ${icon}" style="font-size:10px; color:#6D4C41;"></i>
                            </div>
                            <div>
                                <div style="font-size:9px; font-weight:500; color:#4E342E;">${tx.desc}</div>
                                <div style="font-size:9px; color:#aaa49e;">${tx.date}</div>
                            </div>
                        </div>
                    </td>
                    <td class="py-2.5 text-right font-mono" style="${amountColor} font-size:9px;">
                        ${amountPrefix} ${this.formatCurrency(Math.abs(tx.amount))}
                    </td>
                </tr>
            `;
        });
    },

    async setupClientDashboard(user) {
        document.getElementById('client-account').textContent = user.account;
        document.getElementById('client-name').textContent = user.name;
        this.animateCounter(document.getElementById('client-balance'), user.balance);
        this.showView('view-client');

        const skeletonRow = `<tr><td colspan="2" class="py-3"><div class="skeleton h-4 w-full mb-1"></div></td></tr>`;
        document.getElementById('client-transactions').innerHTML = skeletonRow.repeat(4);

        const [txs, summary, chart, categories, goals, payments, insights] = await Promise.all([
            ApiService.getClientTransactions(user.token),
            ApiService.getFinancialSummary(user.token),
            ApiService.getActivityChart(user.token),
            ApiService.getCategoryExpenses(user.token),
            ApiService.getSavingsGoals(user.token),
            ApiService.getUpcomingPayments(user.token),
            ApiService.getInsights(user.token),
        ]);

        this.renderTransactions(txs);

        const sign = v => v > 0
            ? `<span style="color:#2E7D52">+${v}%</span>`
            : `<span style="color:#C62828">${v}%</span>`;

        document.getElementById('summary-income').textContent = this.formatCurrency(summary.income);
        document.getElementById('summary-expenses').textContent = this.formatCurrency(summary.expenses);
        document.getElementById('summary-saved').textContent = this.formatCurrency(summary.saved);
        document.getElementById('summary-income-change').innerHTML = sign(summary.incomeChange);
        document.getElementById('summary-expenses-change').innerHTML = sign(summary.expensesChange);
        document.getElementById('summary-saved-change').innerHTML = sign(summary.savedChange);

        this.renderChart(chart);
        this.renderCategories(categories);
        this.renderGoals(goals);
        this.renderPayments(payments);
        this.renderInsights(insights);
    },

    async setupWorkerDashboard(user) {
        this.showView('view-worker');

        const hour = new Date().getHours();
        const greeting = hour < 12 ? 'Buenos días' : hour < 18 ? 'Buenas tardes' : 'Buenas noches';
        const firstName = user.name.split(' ')[0];
        document.getElementById('worker-greeting').textContent = `${greeting}, ${firstName}.`;

        const reqs = await ApiService.getWorkerRequests(user.token);
        const pending = reqs.filter(r => r.status === 'Pendiente').length;
        document.getElementById('worker-summary').textContent = `Tienes ${pending} solicitudes pendientes para revisar hoy.`;

        const statusClass = { 'Pendiente': 'badge-pending', 'Revisión': 'badge-review', 'Aprobada': 'badge-approved', 'Rechazada': 'badge-rejected' };
        const priorityClass = { 'Alta': 'priority-high', 'Media': 'priority-medium', 'Baja': 'priority-low' };

        const tbody = document.getElementById('worker-requests');
        tbody.innerHTML = '';
        reqs.forEach(req => {
            tbody.innerHTML += `
                <tr class="row-animate" style="border-bottom:1px solid rgba(78,52,46,0.05);">
                    <td style="padding:12px 0;font-family:monospace;font-size:11px;color:rgba(78,52,46,0.4);">${req.id}</td>
                    <td style="padding:12px 8px;font-weight:500;color:#4E342E;">${req.client}</td>
                    <td style="padding:12px 8px;color:rgba(78,52,46,0.6);font-size:12px;">${req.type}</td>
                    <td style="padding:12px 8px;"><span class="${priorityClass[req.priority] || ''}" style="font-size:12px;">${req.priority}</span></td>
                    <td style="padding:12px 8px;"><span style="font-size:10px;padding:3px 10px;border-radius:99px;font-weight:600;letter-spacing:0.05em;" class="${statusClass[req.status] || 'badge-pending'}">${req.status}</span></td>
                    <td style="padding:12px 8px;font-size:12px;color:rgba(78,52,46,0.45);">${req.date}</td>
                    <td style="padding:12px 0;text-align:right;"><button style="font-size:11px;color:#4E342E;background:#F3E8D6;border:none;padding:5px 12px;border-radius:6px;cursor:pointer;" class="hover:bg-crema-dark transition">Ver</button></td>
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
                <tr class="row-animate">
                    <td class="py-4 font-medium text-espresso">${w.name}</td>
                    <td class="py-4 text-espresso/70">${w.branch}</td>
                    <td class="py-4 text-espresso/70">${w.role}</td>
                    <td class="py-4"><span class="px-2 py-1 bg-crema-dark text-[10px] uppercase rounded tracking-wider">${w.status}</span></td>
                </tr>
            `;
        });
    }
};

document.addEventListener('DOMContentLoaded', () => App.init());