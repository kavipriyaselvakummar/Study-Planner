import { apiFetch, api } from '@/lib/api';

export const authService = {
    async login(formData: FormData) {
        // Use the existing api.login logic for consistency
        const email = formData.get('username') as string;
        const password = formData.get('password') as string;
        return api.login(email, password);
    },

    async signup(data: any) {
        return api.register(data);
    },

    logout() {
        localStorage.removeItem('token');
        window.location.href = '/auth/login';
    }
};
