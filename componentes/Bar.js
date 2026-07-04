const Base = {
    init(pageId, userName = 'Laura Gómez', role = 'worker') {
        Nav.render(userName, role);
        Sidebar.render(pageId);
    }
};