const Sidebar = {
    items: [
        { id: 'dashboard',      icon: 'ti-home-2',          label: 'Inicio',       href: 'dashboard.html' },
        { id: 'clientes',       icon: 'ti-users',           label: 'Clientes',     href: 'clientes.html' },
        { id: 'solicitudes',    icon: 'ti-file-description', label: 'Solicitudes', href: 'solicitudes.html' },
        { id: 'productos',      icon: 'ti-credit-card',     label: 'Productos',    href: 'productos.html' },
        { id: 'creditos',       icon: 'ti-coin',            label: 'Créditos',     href: 'creditos.html' },
        { id: 'citas',          icon: 'ti-calendar',        label: 'Citas',        href: 'citas.html' },
        { id: 'reportes',       icon: 'ti-chart-bar',       label: 'Reportes',     href: 'reportes.html' },
    ],
    bottom: [
        { id: 'configuracion',  icon: 'ti-settings',        label: 'Configuración', href: 'configuracion.html' },
    ],

    render(activeId = 'dashboard') {
        const el = document.getElementById('sidebar');
        if (!el) return;

        const renderItem = (item) => `
            <a href="${item.href}"
               class="sidebar-item ${item.id === activeId ? 'active' : ''}">
                <i class="ti ${item.icon}"></i>
                <span>${item.label}</span>
            </a>
        `;

        el.innerHTML = `
            <div style="padding:0 1rem 1rem 1rem;border-bottom:1px solid rgba(78,52,46,0.06);margin-bottom:0.5rem;">
                <p style="font-size:9px;font-weight:700;letter-spacing:0.15em;text-transform:uppercase;color:rgba(78,52,46,0.35);">Menú principal</p>
            </div>
            ${this.items.map(renderItem).join('')}
            <div style="margin-top:auto;padding:1rem 1rem 0 1rem;border-top:1px solid rgba(78,52,46,0.06);">
                ${this.bottom.map(renderItem).join('')}
            </div>
        `;
    }
};