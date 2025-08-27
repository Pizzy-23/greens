# GREENS ANVISA Compliance Dashboard  

Painel interno da **GREENS** para **cadastro e acompanhamento de produtos medicinais à base de canabinoides**, com foco em **conformidade regulatória com a ANVISA**.  

O projeto é construído como um **monorepo**, contendo:  
- **Backend**: API RESTful em **NestJS** (com **DDD**)  
- **Frontend**: Interface Web em **React + TypeScript**  

---

## 🚀 Tecnologias Utilizadas  

### 🔹 Back-end (NestJS)  
- **Framework**: [NestJS](https://nestjs.com/)  
- **Linguagem**: TypeScript  
- **Arquitetura**: Domain-Driven Design (DDD)  
- **ORM**: TypeORM  
- **Banco de Dados**: PostgreSQL (SQLite opcional para dev)  
- **Validação**: class-validator  
- **Documentação da API**: Swagger  
- **Configuração de Ambiente**: @nestjs/config (dotenv)  

### 🔹 Front-end (React)  
- **Biblioteca**: [React](https://react.dev/)  
- **Linguagem**: TypeScript  
- **Estilização**: Bootstrap  
- **HTTP Client**: Axios  
- **Gerenciamento de Estado**: React Hooks (useState, useEffect, useCallback)  
- **Ambiente**: create-react-app (.env)  

### 🔹 Monorepo  
- **Gerenciador**: Yarn Workspaces  
- **Execução concorrente**: concurrently  

---

## 📁 Estrutura do Projeto  

```bash
GREENS/
├── back/                   # Backend NestJS
│   ├── src/
│   │   ├── products/       # Módulo principal de produtos (DDD)
│   │   │   ├── application/    # Casos de uso, DTOs
│   │   │   ├── domain/         # Entidades, interfaces, regras de negócio
│   │   │   └── infrastructure/ # Repositórios (TypeORM), Controllers (HTTP)
│   │   ├── app.module.ts
│   │   └── main.ts
├── front/                  # Frontend React
│   ├── public/
│   ├── src/
│   │   ├── components/     # Componentes (Form, Lista, etc.)
│   │   ├── services/       # Cliente API (Axios)
│   │   ├── types.ts        # Interfaces e enums compartilhados
│   │   ├── App.tsx
│   │   └── index.tsx
├── package.json            # Yarn Workspaces
└── README.md
```

---

## ⚙️ Configuração e Execução  

### ✅ Pré-requisitos  
- [Node.js](https://nodejs.org/) **v18+**  
- [Yarn](https://yarnpkg.com/) v1 (classic) ou v3 (berry)  
- [PostgreSQL](https://www.postgresql.org/) (produção/homologação)  
  > Para desenvolvimento, é possível usar SQLite.  

---

### 🔹 1. Clonar o repositório  
```bash
git clone <URL_DO_REPOSITORIO>
cd GREENS
```

### 🔹 2. Instalar dependências  
```bash
yarn install
```

### 🔹 3. Configurar variáveis de ambiente  

#### Backend (`back/.env`)  
```env
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=sua_senha_aqui
DB_DATABASE=greens_db

PORT=3001
```

#### Frontend (`front/.env`)  
```env
REACT_APP_API_URL=http://localhost:3001
```

---

### 🔹 4. Configurar Banco de Dados (PostgreSQL)  
Criar o banco de dados:  
```sql
CREATE DATABASE greens_db;
```

O TypeORM cria as tabelas automaticamente na primeira execução.  

---

### 🔹 5. Rodar a aplicação  

Rodar **frontend e backend juntos**:  
```bash
yarn start:all
```

Rodar apenas o backend:  
```bash
yarn start:back
```

Rodar apenas o frontend:  
```bash
yarn start:front
```

---

### 🔹 6. Acessar a aplicação  
- **Frontend**: [http://localhost:3000](http://localhost:3000)  
- **API Swagger**: [http://localhost:3001/api](http://localhost:3001/api)  

---

## 💡 Decisões Técnicas  

- **DDD no Backend**: separação em Domain, Application e Infrastructure.  
- **Regras de Negócio encapsuladas**:  
  - Ex.: Validação de **THC > 0.3%** só permitida se `status_anvisa !== "aprovado"`.  
- **Padrão Repository**: abstrai persistência (TypeORM) da lógica de domínio.  
- **Identificação de Produtos de Risco**:  
  - Backend: rota `GET /products/risky`  
  - Frontend: filtro *Show Risky Only* com destaque visual (linhas vermelhas + explicação).  

---

## 🚀 Melhorias Futuras  

- ✅ Testes unitários e de integração (backend e frontend)  
- ✅ Autenticação e autorização (JWT)  
- ✅ Migrations (em vez de `synchronize: true`)  
- ✅ Paginação e filtros avançados  
- ✅ Feedback visual no frontend (loaders, spinners)  
- ✅ Internacionalização (i18n)  

---

## 📜 Licença  
Este projeto foi desenvolvido para fins de estudo e demonstração.  
