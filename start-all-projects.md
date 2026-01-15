# Como rodar todos os projetos

## Opção 1: Rodar um por vez (recomendado para testar)

### 1. E-commerce Platform (porta 3001)
```bash
cd projects/ecommerce-platform
npm install
npm run dev
```
Acesse: http://localhost:3001

### 2. Task Manager Pro (porta 3002)
```bash
cd projects/task-manager-pro
npm install
npm run dev
```
Acesse: http://localhost:3002

### 3. Portfolio CMS (porta 3003)
```bash
cd projects/portfolio-cms
npm install
npm run dev
```
Acesse: http://localhost:3003

### 4. Social Media Dashboard (porta 3004)
```bash
cd projects/social-media-dashboard
npm install
npm run dev
```
Acesse: http://localhost:3004

### 5. AI Chat Bot (porta 3005)
```bash
cd projects/ai-chat-bot
npm install
npm run dev
```
Acesse: http://localhost:3005

## Opção 2: Rodar todos simultaneamente

Abra 6 terminais diferentes:

**Terminal 1 - Portfólio principal (porta 3000):**
```bash
npm run dev
```

**Terminal 2 - E-commerce:**
```bash
cd projects/ecommerce-platform && npm run dev
```

**Terminal 3 - Task Manager:**
```bash
cd projects/task-manager-pro && npm run dev
```

**Terminal 4 - Portfolio CMS:**
```bash
cd projects/portfolio-cms && npm run dev
```

**Terminal 5 - Social Dashboard:**
```bash
cd projects/social-media-dashboard && npm run dev
```

**Terminal 6 - AI Chat Bot:**
```bash
cd projects/ai-chat-bot && npm run dev
```

## URLs dos projetos

- Portfólio: http://localhost:3000
- E-commerce: http://localhost:3001
- Task Manager: http://localhost:3002
- Portfolio CMS: http://localhost:3003
- Social Dashboard: http://localhost:3004
- AI Chat Bot: http://localhost:3005

## Nota importante

Os links "Ver Projeto" no portfólio apontam para localhost nas portas específicas. 
Você precisa ter cada projeto rodando para os links funcionarem!
