// src/api/authApi.js
import axiosClient from './axiosClient';
// Auth très simple pour atelier (NE PAS faire en prod tel quel)
export async function loginWithJson(email, password) {
    const res = await axiosClient.get('/users', {
        params: { email, password },
    });
    const users = res.data;
    if (!users || users.length === 0) {
        throw new Error('Email ou mot de passe invalide');
    }
    const user = users[0];
    const fakeToken =`user-${user.id}-${Date.now()}`;
    return {
        token: fakeToken, 
        user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
    },
};
}