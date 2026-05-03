# 🚀 Cosmic Crush Backend — Vercel

## Deploy na Vercel (gratuito, 3 passos)

### 1. Criar conta
- Acesse https://vercel.com
- Login com GitHub (gratuito)

### 2. Fazer upload
- Clique em **"Add New Project"**
- Escolha **"Import Git Repository"** OU arraste a pasta direto
- Se não tiver GitHub: use **Vercel CLI**
  ```bash
  npm i -g vercel
  vercel deploy
  ```

### 3. Configurar variável de ambiente
- No painel Vercel → seu projeto → **Settings → Environment Variables**
- Adicione:

| Nome | Valor |
|------|-------|
| `PI_API_KEY` | sua chave do Pi Developer Portal |

- A chave está em: Pi Developer Portal → seu app → **"API Keys"**
- Clique em **Redeploy** após adicionar

### 4. Pegar a URL
- Vercel gera algo como: `https://cosmic-crush-backend.vercel.app`
- Copie essa URL e coloque no jogo onde está `BACKEND_URL`

---

## Rotas disponíveis

| Método | Rota | Função |
|--------|------|--------|
| GET | /api | Status do servidor |
| POST | /api/auth/verify | Verifica token Pi |
| POST | /api/payments/approve | Aprova pagamento |
| POST | /api/payments/complete | Completa pagamento |
| POST | /api/payments/incomplete | Trata pagamento pendente |
| POST | /api/ads/verify | Verifica ad assistido |
| POST | /api/scores/submit | Salva pontuação |
| GET | /api/ranking/global | Top 100 jogadores |
