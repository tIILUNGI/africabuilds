# Canal de Ética

Plataforma web institucional para denúncias confidenciais e anónimas, com acompanhamento por protocolo e painel de gestão para tratamento responsável de irregularidades.

---

## Visão geral

O **Canal de Ética** permite reportar situações como corrupção, fraude, assédio, abuso de poder, discriminação e outras irregularidades, com três modalidades:

1. **Denúncia identificada** — o denunciante informa a sua identidade.
2. **Denúncia confidencial** — a identidade é protegida e tratada com acesso restrito.
3. **Denúncia anónima** — sem identificação; o acompanhamento é feito pelo código.

Após o envio, o denunciante recebe um protocolo no formato `ANG-AAAA-XXXXXX` e pode acompanhar o estado:

**Recebida → Em Análise → Em Investigação → Concluída**

O acompanhamento não expõe detalhes confidenciais da investigação.

---

## Estado atual do projeto

### Interface pública (UI/UX)
- Landing page **institucional, limpa e corporativa**, sem carrossel de fundo.
- Hero com mensagem clara, CTAs principais e cartão de confiança.
- Secções com **cartões profissionais**, hierarquia visual clara e pouco ruído de informação.
- Animações subtis de interface, com suporte a `prefers-reduced-motion`.
- Layout **responsivo** (mobile, tablet e desktop) e focado em acessibilidade.
- Navegação simples com ações principais: **Fazer denúncia** e **Acompanhar denúncia**.
- Páginas públicas: **Como funciona**, **Código de Ética** e **Termos de Privacidade**.
- FAQ em acordeão acessível e secção de contactos/apoio.

### Área do denunciante
- Wizard de denúncia em passos, com validação progressiva.
- Seleção de tipo de denúncia e categoria.
- Registo de factos, envolvidos e evidências (opcional).
- Geração de protocolo único.
- Consulta de estado por protocolo e comunicação com a unidade de ética.

### Painel de gestão (compliance)
- Acesso interno camuflado no rodapé (2 cliques no copyright).
- Dashboard com KPIs e gráficos.
- Triagem, estados, prioridade, notas internas e conclusão.
- Pesquisa/filtros, relatórios e exportação CSV.
- Gestão de utilizadores, auditoria e configurações.

---

## Problema que resolve

Muitos canais de denúncia falham porque:

- as pessoas têm medo de se identificar;
- depois de denunciar, não recebem retorno;
- não existe processo claro de triagem e verificação;
- denúncias falsas podem prejudicar inocentes sem controlo.

O Canal de Ética responde com anonimato opcional, protocolo de acompanhamento e fluxo formal de tratamento, reforçando a ideia de que **denunciar não é condenar**.

---

## Fluxo de tratamento

**Denúncia → Triagem → Verificação preliminar → Investigação → Evidências → Conclusão**

Este fluxo protege o denunciante de boa-fé e também quem é acusado injustamente.

---

## Tecnologias

| Camada | Tecnologia |
|---|---|
| Frontend | React 18 + TypeScript |
| Build | Vite 5 |
| Estilos | Tailwind CSS 3 |
| Ícones | Material Symbols Outlined + Lucide React |
| Persistência (demo) | LocalStorage (sem backend) |
| Qualidade | ESLint + TypeScript build (`tsc -b`) |

---

## Estrutura do projeto

```text
canal-etica-app/
├── public/                  # Logótipo, favicon e assets estáticos
├── src/
│   ├── components/
│   │   ├── admin/           # Componentes visuais do painel
│   │   ├── common/          # Componentes base
│   │   ├── layout/          # Header, footer e shell público
│   │   ├── pages/           # Páginas institucionais públicas
│   │   ├── AdminDashboard.tsx
│   │   ├── LandingPage.tsx
│   │   ├── Login.tsx
│   │   ├── NewReport.tsx
│   │   └── TrackReport.tsx
│   ├── services/storage.ts  # Persistência LocalStorage (demo)
│   ├── types/index.ts       # Tipos do domínio
│   ├── utils/reportsStore.ts
│   ├── App.tsx              # Rotas/estado de navegação
│   ├── index.css            # Sistema visual/base de estilos
│   └── main.tsx
├── index.html
├── tailwind.config.js
├── package.json
└── vite.config.ts
```

---

## Como executar

### Pré-requisitos
- Node.js 18+
- npm

### Instalação e desenvolvimento

```bash
npm install
npm run dev
```

Abrir o endereço indicado no terminal (ex.: `http://localhost:5173`).

### Build de produção

```bash
npm run build
npm run preview
```

### Lint

```bash
npm run lint
```

---

## Credenciais de demonstração

| Perfil | E-mail | Palavra-passe |
|---|---|---|
| Gestor | `admin@etica.ao` | `admin123` |

Acesso ao login: **2 cliques** no texto `© … Canal de Ética` no rodapé da página pública.

> Ambiente de demonstração: autenticação simplificada e dados armazenados no LocalStorage do browser.

---

## Limitações atuais (demo)

- Sem backend real / base de dados centralizada.
- Autenticação de demonstração (sem JWT/OAuth/2FA real).
- Sem encriptação ponta a ponta real.
- Sem notificações reais por e-mail/SMS.
- Escalabilidade institucional requer API, RBAC server-side, auditoria e conformidade legal.

---

## Roadmap sugerido

1. Backend com API, base de dados e autenticação robusta.
2. Encriptação, gestão de segredos e políticas de retenção.
3. Notificações por e-mail/SMS.
4. Perfis avançados (triagem, investigador, auditor).
5. Relatórios PDF e integrações institucionais.
6. Testes automatizados e evolução contínua de acessibilidade (WCAG).

---

## Repositório

- **Repositório atual:** [tIILUNGI/africabuilds](https://github.com/tIILUNGI/africabuilds)

---

## Autor

**Ebenezer Constantino Vilola Cangondo**  
Projecto: *Canal de Ética — Denúncia Confidencial*

*Integridade · Confidencialidade · Responsabilidade*
