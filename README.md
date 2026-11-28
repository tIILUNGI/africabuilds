# Canal de Ética

Plataforma web de denúncia confidencial e anónima, desenvolvida para organizações e instituições que precisam de um canal seguro para reportar irregularidades com acompanhamento do processo.

---

## Autor

| | |
|---|---|
| **Nome** | Ebenezer Constantino Vilola Cangondo |
| **Projecto** | Canal de Ética — aplicação de candidatura TICNES Scholarship 2026 |
| **Repositório de candidatura** | [application_2026_Ebenezer_Constantino_Vilola_Cangondo_01](https://github.com/ticnes-scholarship/application_2026_Ebenezer_Constantino_Vilola_Cangondo_01) |
| **Idioma da interface** | Português (pt-AO) |

---

## Visão geral

O **Canal de Ética** permite que qualquer pessoa reporte situações como corrupção, fraude, assédio, abuso de poder e outras irregularidades, escolhendo o nível de identificação:

1. **Denúncia identificada** — informa quem é  
2. **Denúncia confidencial** — a identidade fica protegida e só é conhecida pela unidade de ética  
3. **Denúncia anónima** — não fornece a identidade; o acompanhamento faz-se só com o código  

Depois de denunciar, a pessoa recebe um protocolo no formato `ANG-AAAA-XXXXXX` e pode acompanhar o estado:

**Recebida → Em Análise → Em Investigação → Concluída**

Sem acesso a detalhes confidenciais da investigação.

---

## Problema que resolve

Muitos canais de denúncia falham porque:

- as pessoas têm medo de se identificar  
- depois de denunciar, nunca sabem o que aconteceu  
- não há processo claro de triagem e verificação  
- denúncias falsas podem prejudicar inocentes sem controlo  

Esta aplicação responde a esses pontos com anonimato opcional, protocolo de acompanhamento e um fluxo formal de gestão que não trata a denúncia como automaticamente verdadeira.

---

## Como funciona

### Para o denunciante

1. Acede à landing page e escolhe **Registar denúncia**  
2. Selecciona o tipo (identificada / confidencial / anónima)  
3. Escolhe a categoria da irregularidade  
4. Descreve os factos, indica envolvidos (opcional) e anexa evidências (opcional)  
5. Recebe o **código da denúncia** (deve guardar; não é enviado por e-mail)  
6. Usa **Verificar protocolo** para consultar o estado e trocar mensagens com a unidade de ética  

### Para o gestor (compliance)

1. Acesso interno camuflado (2 cliques no texto de copyright do rodapé)  
2. Login com credenciais de gestor  
3. Usa o painel para:  
   - dashboard com KPIs e gráficos  
   - triagem e actualização de estados  
   - prioridade, notas internas e conclusão  
   - comunicação com o denunciante  
   - relatórios e exportação CSV  
   - utilizadores, auditoria e configurações (perfil, organização, canal, segurança, dados)  

### Protecção contra falsas denúncias

O processo interno previsto é:

**Denúncia → Triagem → Verificação preliminar → Investigação → Evidências → Conclusão**

Uma denúncia deliberadamente falsa pode ser tratada como violação das regras do canal. Assim o sistema procura proteger tanto o denunciante de boa-fé como a pessoa acusada injustamente.

---

## O que pode ser denunciado

| Categoria | Exemplos |
|---|---|
| Corrupção | Suborno, pagamento ilegal |
| Fraude | Desvio, falsificação, manipulação |
| Conflito de interesses | Favorecimento de familiares ou empresas |
| Abuso de poder | Uso indevido da posição |
| Assédio | Moral, sexual ou profissional |
| Contratação | Manipulação de concursos e contratos |
| Uso de recursos | Viaturas, dinheiro ou equipamentos usados indevidamente |
| Outras irregularidades | Situações que não se enquadram acima |

---

## Funcionalidades

### Público
- Landing page com carrossel temático e identidade visual do canal  
- Páginas: Como funciona, Código de Ética, Termos de Privacidade  
- Wizard completo de denúncia  
- Acompanhamento por protocolo com timeline de estados  
- Login / registo de cidadãos (opcional)  

### Painel de gestão
- Dashboard operacional (totais, taxa de conclusão, prioridade, gráficos)  
- Gestão de denúncias com pesquisa e filtros  
- Relatórios e exportação CSV  
- Gestão de utilizadores e permissões  
- Registo de auditoria  
- Configurações: perfil do gestor, organização, canal, notificações, segurança e dados  

---

## Tecnologias

| Camada | Tecnologia |
|---|---|
| Framework | React 18 + TypeScript |
| Build | Vite 5 |
| Estilos | Tailwind CSS 3 |
| Ícones | Material Symbols + Lucide React |
| Persistência | LocalStorage (demo, sem backend) |
| Deploy | Compatível com Vercel / hosting estático |

---

## Estrutura do projecto

```
canal-etica-app/
├── public/                 # Imagens do carrossel, R.png, favicon
├── src/
│   ├── components/
│   │   ├── admin/          # Gráficos do painel
│   │   ├── layout/         # Header e footer públicos
│   │   ├── pages/          # Privacidade, Ética, Como funciona
│   │   ├── LandingPage.tsx
│   │   ├── NewReport.tsx
│   │   ├── TrackReport.tsx
│   │   ├── Login.tsx
│   │   └── AdminDashboard.tsx
│   ├── services/storage.ts # Persistência e dados demo
│   ├── types/index.ts
│   ├── utils/reportsStore.ts
│   ├── App.tsx
│   └── index.css
├── package.json
├── tailwind.config.js
└── vite.config.ts
```

---

## Como executar

### Pré-requisitos
- Node.js 18+
- npm

### Instalação e desenvolvimento

```bash
git clone https://github.com/ticnes-scholarship/application_2026_Ebenezer_Constantino_Vilola_Cangondo_01.git
cd application_2026_Ebenezer_Constantino_Vilola_Cangondo_01

# se estiver na branch master do projecto:
git checkout master

npm install
npm run dev
```

Abrir o endereço indicado no terminal (normalmente `http://localhost:5173`).

### Build de produção

```bash
npm run build
npm run preview
```

---

## Credenciais de demonstração

| Perfil | E-mail | Palavra-passe |
|---|---|---|
| Gestor | `admin@etica.ao` | `admin123` |

Acesso ao login: **2 cliques** no texto `© … Canal de Ética` no rodapé da página pública.

> Este é um ambiente de demonstração. As palavras-passe não estão hashadas e os dados ficam no browser (LocalStorage).

---

## Prós (vantagens)

- **Fácil de usar** — fluxo guiado e interface clara  
- **Anonimato flexível** — três modalidades de denúncia  
- **Acompanhamento real** — o denunciante não fica no escuro após submeter  
- **Painel completo** — dashboard, gráficos, filtros, auditoria e configurações  
- **Sem backend obrigatório** — corre localmente e em hosting estático para demos  
- **Custo baixo de arranque** — ideal para protótipo, formação ou prova de conceito  
- **Identidade visual própria** — marca “Denúncia Anónima” e conteúdos institucionais  
- **Exportação** — CSV para análise externa  

## Contras (limitações)

- **Sem backend real** — dados no LocalStorage; não serve sozinho para produção crítica  
- **Segurança limitada na demo** — autenticação simplificada, sem JWT/OAuth/2FA real  
- **Sem encriptação ponta a ponta real** — menções de AES são conceptuais no protótipo  
- **Sem base de dados centralizada** — cada browser tem a sua “base” local  
- **Sem notificações reais por e-mail** — toggles de alerta são de configuração UI  
- **Escalabilidade** — para uso institucional nacional seria necessário API, BD, RBAC e auditoria server-side  
- **Dependência do protocolo** — se o denunciante anónimo perder o código, perde o acompanhamento  

---

## Roadmap sugerido (próximos passos)

1. Backend (API + base de dados) com autenticação robusta  
2. Encriptação real e retenção conforme política de privacidade  
3. Notificações por e-mail / SMS  
4. Roles avançados (triagem, investigador, auditor)  
5. Relatórios PDF oficiais e integrações institucionais  
6. Testes automatizados e acessibilidade (WCAG)  

---

## Decisões de desenho importantes

- O botão de login **não** aparece no header público, para reduzir tentativas indevidas de acesso ao painel  
- O carrossel da landing usa imagens locais por tipo de irregularidade; o círculo com `R.png` mantém-se como rosto do sistema  
- O gestor pode atribuir prioridade e notas internas sem expor isso ao denunciante  
- O sistema deixa claro que denunciar não equivale a condenar: há triagem e verificação  

---

## Licença e uso

Projecto desenvolvido por **Ebenezer Constantino Vilola Cangondo** no âmbito da candidatura **TICNES Scholarship 2026**.

Uso demonstrativo / académico. Adaptação para produção exige reforço de segurança, backend e conformidade legal com a entidade gestora do canal.

---

## Contacto / candidatura

- GitHub (candidatura): [ticnes-scholarship/application_2026_Ebenezer_Constantino_Vilola_Cangondo_01](https://github.com/ticnes-scholarship/application_2026_Ebenezer_Constantino_Vilola_Cangondo_01)

---

*Integridade · Confidencialidade · Responsabilidade*
