const Nav = {
    render(userName = 'Usuario', role = 'worker') {
        const nav = document.getElementById('main-nav');
        if (!nav) return;

        nav.classList.remove('hidden');
        nav.innerHTML = `
            <div class="w-full px-6">
                <div class="flex justify-between h-16">
                    <div class="flex items-center gap-3">
                        <i class="fa-solid fa-building-columns text-espresso text-xl"></i>
                        <span class="font-semibold tracking-widest text-espresso">RARITY BANCO</span>
                        <span class="px-2 py-0.5 text-[10px] uppercase tracking-wider rounded border border-espresso/20 text-espresso/70 hidden sm:block">${role}</span>
                    </div>
                    <div class="flex items-center gap-4">
                        <span class="hidden sm:block text-sm text-espresso/80 font-medium">${userName}</span>
                        <a href="../index.html" class="text-espresso/50 hover:text-espresso transition text-sm">
                            <i class="fa-solid fa-right-from-bracket"></i>
                        </a>
                    </div>
                </div>
            </div>
        `;
    }
};