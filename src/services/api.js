import axios from 'axios';

// Instância Axios preparada para integrações futuras com a API da escola
// No MVP, o envio de formulário é simulado localmente
const api = axios.create({
  baseURL: 'https://api.senai.br/v1',
  timeout: 10000,
  headers: { 'Content-Type': 'application/json' },
});

export const submitContactForm = async (formData) => {
  // Simulação: em produção faria api.post('/contact', formData)
  return new Promise((resolve) => {
    setTimeout(() => resolve({ success: true }), 1500);
  });
};

export default api;
