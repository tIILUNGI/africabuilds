# Guião do vídeo de demonstração — Canal de Ética

**Limite:** 2 minutos · MP4/MOV/WebM · menos de 50 MB · prazo 20/11 às 23h59
**Objectivo:** mostrar, sem cortes de magia, que o fluxo completo funciona: denúncia anónima → protocolo → triagem no painel → resposta → consulta do estado.

---

## Antes de gravar (15 minutos)

1. **Usa o site publicado: https://eticalc.netlify.app** — é exactamente o link que o júri vai abrir.
   Alternativa (se a Netlify estiver lenta): `npm run build` + `npm run preview`.
   Na primeira visita ao painel, os 18 casos de demonstração são semeados automaticamente — bom para o vídeo.

2. **Prepara o browser**
   - Chrome ou Edge, janela **1280×720** (ou 1920×1080 se o ficheiro ficar abaixo de 50 MB).
   - `Ctrl+Shift+B` para esconder a barra de favoritos.
   - Zoom a 100 % (`Ctrl+0`).
   - Fecha todas as outras abas. Activa **Não perturbe** no Windows (`Win+A`).
   - Perfil limpo ou janela anónima, para não aparecerem os teus dados.

3. **Prepara o painel para parecer vivo**
   - Abre a aplicação uma vez e entra no painel; isso semeia 18 denúncias de demonstração.
   - Sai (`Terminar sessão`) para o vídeo começar do zero.

4. **Prepara os textos que vais colar** (para não escreveres à frente da câmara)
   - Título: `Pagamento exigido para adjudicação de contrato`
   - Relato: `Em fevereiro de 2026, foi pedido o pagamento de 150.000 kz a uma empresa concorrente para facilitar a adjudicação de um contrato de fornecimento. O pedido foi feito numa reunião presencial por um responsável da área de contratação. Existem trocas de mensagens a confirmar o valor e a data de entrega.`
   - Envolvidos: `Responsável da área de contratação (nome reservado)`
   - Resposta do gestor: `Recebemos a sua denúncia e confirmamos a recepção. O caso está em análise preliminar. Não é necessário identificar-se; mantenha este protocolo guardado.`

> Usa **dados fictícios**. Não mostres nomes reais de pessoas ou empresas.

---

## Guião (tempo e acções)

### 0:00 – 0:10 · Abertura
**Ecrã:** landing page. Scroll suave de meia página e volta ao topo.
**Voz:** «Canal de Ética: uma plataforma para denunciar corrupção, fraude e assédio sem medo — e acompanhar o processo até ao fim.»

### 0:10 – 0:14 · O problema em duas frases
**Ecrã:** secção «Escolha como denunciar» (três modalidades).
**Voz:** «O problema não é só denunciar. É denunciar e nunca saber o que aconteceu. Aqui há três formas de o fazer: identificada, confidencial e anónima.»

### 0:14 – 0:42 · Wizard de denúncia
**Acções:**
1. Clica **Registar denúncia**.
2. Passo 1: escolhe **Denúncia anónima**. Avança.
3. Passo 2: escolhe **Corrupção**. Avança.
4. Passo 3: cola o título e o relato. Avança.
5. Passo 4: cola os envolvidos. Avança.
6. Passo 5: não anexes nada (mais rápido) e clica **Submeter denúncia**.

**Voz:** «Cinco passos, sem conta e sem dados pessoais. Tipo, categoria, relato, envolvidos e evidências opcionais.»

### 0:42 – 0:48 · Protocolo
**Ecrã:** ecrã de confirmação com o código.
**Acção:** selecciona o código com o rato e copia (`Ctrl+C`).
**Voz:** «No fim recebo um protocolo. É a única chave: não há e-mail, não há conta. Quem tem o código, acompanha o caso.»

### 0:48 – 0:58 · Acesso ao painel
**Acções:** **Voltar ao início** → dois cliques rápidos no texto `© 2026 Canal de Ética` do rodapé → login.
Escreve `admin@etica.ao` e `admin123` → **Entrar no sistema**.
**Voz:** «Do outro lado, a unidade de ética entra no painel de gestão.»

### 0:58 – 1:12 · Dashboard
**Ecrã:** dashboard. Passa o rato pelos KPIs e pelos gráficos, sem parar muito.
**Voz:** «Dashboard com volume, o que aguarda triagem, taxa de conclusão e casos críticos. Distribuição por estado, categoria e tipo de denúncia.»

### 1:12 – 1:28 · Triagem
**Acções:** **Denúncias** → abre a denúncia mais recente (a que acabaste de criar, estado *Recebida*) → clica **Em Análise** → clica **Alta** em prioridade.
**Voz:** «A denúncia entrou como Recebida. Aqui defino o estado e a prioridade — e há uma regra importante: nada é tratado como verdade até ser verificado.»

### 1:28 – 1:38 · Nota interna e resposta
**Acções:** escreve na caixa **Notas internas**: `Verificar contrato e mensagens.` → **Guardar notas** → escreve a resposta na caixa **Responder** → botão de enviar.
**Voz:** «Notas internas que o denunciante nunca vê, e uma resposta que ele vê.»

### 1:38 – 1:52 · O denunciante volta
**Acções:** **Terminar sessão** → **Verificar protocolo** → cola o código → **Verificar protocolo** → mostra a timeline actualizada e a mensagem da ética.
**Voz:** «Sem login, com o mesmo código: o estado mudou e há uma resposta. É isto que evita o silêncio depois da denúncia.»

### 1:52 – 2:00 · Fecho
**Ecrã:** volta à landing ou cartão final com o nome do projecto.
**Voz:** «Canal de Ética. Denunciar não é condenar. Acompanhar não é um favor.»

---

## Gravação

| Ferramenta | Como |
|---|---|
| **Xbox Game Bar** (já vem no Windows) | `Win + Alt + R` começa/termina. Grava em MP4 na pasta `Vídeos/Capturas`. |
| **OBS Studio** (grátis) | Cena «Ecrã» + microfone. Saída MP4, 30 fps. |
| **PowerPoint** | `Inserir → Gravação de ecrã` — rápido para trechos, mas limita a 5 min por take. |

**Regras que evitam repetir:**
- Faz primeiro um ensaio completo **sem gravar**, com o cronómetro. Se passar de 2:00, corta o dashboard, não o fluxo.
- Fala devagar. É melhor 1:50 com pausas do que 2:00 atropelado.
- Um único take contínuo é mais convincente do que dez cortes.
- Se errares a meio, **não recomeces do zero**: termina e grava só o trecho falhado para juntar depois.

---

## Comprimir para ficar abaixo de 50 MB

2 minutos a 1080p podem passar dos 50 MB. Duas opções:

1. **HandBrake** (grátis): preset *Fast 720p30* → ficheiro de ~20–35 MB.
2. **CapCut / Clipchamp**: exportar em 720p, qualidade «Recomendada».

Confirma no Explorer: botão direito → **Propriedades** → tamanho < 50 MB e extensão `.mp4`.

Se mesmo assim falhar, o regulamento prevê o envio por WhatsApp para **+244 950 927 501** com o nome do projeto.

---

## Checklist final

- [ ] Duração ≤ 2:00
- [ ] Ficheiro ≤ 50 MB, MP4/MOV/WebM
- [ ] Áudio audível (ou legendas queimadas no vídeo)
- [ ] Nenhum dado pessoal real visível
- [ ] Fluxo completo: denúncia → protocolo → painel → resposta → consulta
- [ ] Nome do projeto dito em voz alta na abertura e no fecho
