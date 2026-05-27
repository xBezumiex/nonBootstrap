class Storage {
    static getAll(key) {
        return JSON.parse(localStorage.getItem(key) || '[]');
    }

    static save(key, data) {
        localStorage.setItem(key, JSON.stringify(data));
    }

    static getCurrentUser() {
        return localStorage.getItem('currentUser');
    }

    static setCurrentUser(login) {
        localStorage.setItem('currentUser', login);
    }

    static logout() {
        localStorage.removeItem('currentUser');
    }
}
