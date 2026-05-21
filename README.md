# SENAI Cursos — App Mobile

Aplicativo mobile desenvolvido em **React Native + Expo** para o **SENAI Suíço-Brasileiro**, permitindo que alunos e interessados consultem os cursos de desenvolvimento da escola, visualizem detalhes e realizem matrículas.

---

## Índice

1. [Protótipo e Style Guide](#1-protótipo-e-style-guide)
2. [Arquitetura de Pastas](#2-arquitetura-de-pastas)
3. [Requisitos Funcionais e Não-Funcionais](#3-requisitos-funcionais-e-não-funcionais)
4. [Biblioteca de Interface — Justificativa](#4-biblioteca-de-interface--justificativa)
5. [Instalação e Configuração do Ambiente](#5-instalação-e-configuração-do-ambiente)
6. [Criação do App e Instalação de Pacotes](#6-criação-do-app-e-instalação-de-pacotes)
7. [Organização do Projeto](#7-organização-do-projeto)
8. [Componentes Criados](#8-componentes-criados)
9. [Configurações do App](#9-configurações-do-app)
10. [Como Testar](#10-como-testar)

---

## 1. Protótipo e Style Guide

### Paleta de Cores

| Token             | Hexadecimal | Uso                                      |
|-------------------|-------------|------------------------------------------|
| `primary`         | `#003875`   | Cabeçalhos, botão principal, tab bar     |
| `secondary`       | `#E8A000`   | Estrelas de avaliação, destaque dourado  |
| `background`      | `#F0F4F8`   | Fundo das telas                          |
| `surface`         | `#FFFFFF`   | Cards e modais                           |
| `text`            | `#1A1A2E`   | Texto principal                          |
| `textSecondary`   | `#5C6B7A`   | Texto secundário, placeholders           |
| `error`           | `#E53935`   | Mensagens de erro                        |
| `border`          | `#D0D9E3`   | Bordas e divisores                       |

### Cores por Área

| Área              | Cor       |
|-------------------|-----------|
| Front-End         | `#1976D2` |
| Back-End          | `#388E3C` |
| Banco de Dados    | `#7B1FA2` |
| UI/UX             | `#E64A19` |
| Projetos / Scrum  | `#F57C00` |
| DevOps com Nuvem  | `#00796B` |

### Tipografia

- Fonte padrão do sistema (San Francisco no iOS / Roboto no Android)
- Títulos: `fontWeight: '800'`, tamanhos entre 15–22px
- Corpo: `fontWeight: '400'–'500'`, 13–14px, `lineHeight: 18–22`
- Labels de área: `fontWeight: '700'`, 11px, `textTransform: 'uppercase'`

### Componentes Principais

- **CourseCard** — card com barra colorida de área, título, subtítulo, metadados e estrelas
- **CourseModal** — modal com detalhes completos, botão de matrícula e contato
- **AreaFilter** — chips horizontais roláveis para filtrar por área
- **Bottom Tab Bar** — 3 abas: Cursos, Escola, Contato

---

## 2. Arquitetura de Pastas

```
courses-app/
├── App.js                    # Ponto de entrada; monta providers globais
├── app.json                  # Configuração do Expo (nome, ícone, splash)
├── babel.config.js           # Preset Expo + plugin Reanimated
├── package.json              # Dependências do projeto
└── src/
    ├── assets/               # Imagens, ícones e fontes locais
    ├── components/           # Componentes reutilizáveis
    │   ├── AreaFilter.js     # Chips de filtro horizontal
    │   ├── CourseCard.js     # Card de curso na lista
    │   └── CourseModal.js    # Modal de detalhes do curso
    ├── routes/
    │   └── index.js          # Configuração do Bottom Tab Navigator
    ├── screens/
    │   ├── HomeScreen.js     # Lista de cursos com busca e filtro
    │   ├── AboutScreen.js    # Informações sobre a escola
    │   └── ContactScreen.js  # Formulário e canais de contato
    ├── services/
    │   ├── api.js            # Instância Axios (integrações externas)
    │   └── database.js       # Camada SQLite: init, seed e queries
    └── styles/
        └── theme.js          # Cores, tema React Native Paper
```

### Por que essa divisão?

| Pasta         | Responsabilidade                                                                 |
|---------------|----------------------------------------------------------------------------------|
| `assets/`     | Recursos estáticos desacoplados do código-fonte                                  |
| `components/` | Blocos reutilizáveis sem estado de negócio; fáceis de testar isoladamente        |
| `routes/`     | Navegação centralizada; mudar de Stack para Tab afeta apenas este arquivo        |
| `screens/`    | Uma tela = um arquivo; orquestra componentes + serviços sem duplicar lógica      |
| `services/`   | Toda I/O (banco, rede) isolada; trocar SQLite por API REST muda só este diretório|
| `styles/`     | Design tokens em um único lugar; alterar a paleta propaga para todo o app        |

---

## 3. Requisitos Funcionais e Não-Funcionais

### Requisitos Funcionais (RF)

| ID   | Descrição                                                                  |
|------|----------------------------------------------------------------------------|
| RF01 | Listar todos os cursos na tela inicial em uma `FlatList` rolável           |
| RF02 | Filtrar cursos por área via chips horizontais                              |
| RF03 | Buscar cursos por título, descrição ou professor em tempo real             |
| RF04 | Abrir modal com detalhes completos ao tocar em um curso                    |
| RF05 | Botão "Realizar Matrícula" com confirmação por `Alert`                     |
| RF06 | Botão "Contato com a Escola" abrindo cliente de e-mail nativo              |
| RF07 | Tela sobre a escola com estatísticas, missão, valores e endereço           |
| RF08 | Tela de contato com formulário validado e canais clicáveis (e-mail, tel)   |

### Requisitos Não-Funcionais (RNF)

| ID    | Descrição                                                                 |
|-------|---------------------------------------------------------------------------|
| RNF01 | `ActivityIndicator` exibido durante carregamento do banco de dados        |
| RNF02 | Tela de erro amigável caso o banco falhe ao inicializar                   |
| RNF03 | Dados dos cursos persistidos em SQLite (offline-first)                    |
| RNF04 | `SafeAreaView` em todas as telas para compatibilidade com notch           |
| RNF05 | Layout responsivo com `flex` — adaptável a diferentes tamanhos de tela    |
| RNF06 | Validação do formulário de contato antes do envio                        |
| RNF07 | Banco populado automaticamente no primeiro acesso (seed automático)       |

---

## 4. Biblioteca de Interface — Justificativa

Este projeto utiliza **[React Native Paper](https://reactnativepaper.com/) v5**.

**Por que React Native Paper?**

1. **Material Design 3 nativo** — componentes como `Modal`, `Portal`, `Button`, `Chip` e `TextInput` já seguem as diretrizes visuais modernas sem configuração extra.
2. **Sistema de temas** — a paleta de cores do SENAI é definida uma única vez em `src/styles/theme.js` e propagada para todos os componentes da biblioteca automaticamente.
3. **`Portal` para modais** — o `Portal` renderiza o modal na raiz da árvore de componentes, evitando problemas de `z-index` e overflow que afetam modais dentro de listas.
4. **`TextInput` controlado** — o `TextInput` do Paper oferece label flutuante (modo `outlined`) com estado de foco/erro visual, reduzindo código de estilização manual.
5. **Manutenção ativa** — mantida pela Callstack, referência em React Native; compatível com Expo e React Native 0.81+.
6. **Redução de boilerplate** — sem a biblioteca seriam necessários ~150 linhas extras de `StyleSheet` para replicar o comportamento do `Modal + Portal + Button`.

---

## 5. Instalação e Configuração do Ambiente

### Pré-requisitos

| Ferramenta        | Versão mínima | Download                              |
|-------------------|---------------|---------------------------------------|
| Node.js           | 18.x LTS      | https://nodejs.org                    |
| npm               | 9.x           | Incluído no Node.js                   |
| Git               | 2.x           | https://git-scm.com                   |
| Expo CLI          | latest        | `npm install -g expo-cli`             |
| Android Studio    | Hedgehog+     | https://developer.android.com/studio  |

### Configurar Android Studio para emulação

1. Abra o **Android Studio** → _More Actions_ → **Virtual Device Manager**
2. Clique em **Create Device** → escolha _Pixel 7_ → _Next_
3. Selecione a imagem de sistema **API 34 (Android 14)** → _Download_ se necessário → _Next_ → _Finish_
4. Inicie o emulador clicando no ícone ▶

### Verificar instalação

```bash
node -v        # v18.x ou superior
npm -v         # 9.x ou superior
expo --version # 0.x
```

---

## 6. Criação do App e Instalação de Pacotes

### Clonar o repositório

```bash
git clone https://github.com/<seu-usuario>/courses-app.git
cd courses-app
```

### Instalar dependências

```bash
npm install
```

Isso instala todos os pacotes listados em `package.json`, incluindo:

| Pacote                          | Versão      | Finalidade                                     |
|---------------------------------|-------------|------------------------------------------------|
| `expo`                          | ~54.0.33    | Runtime e ferramentas Expo                     |
| `react-native`                  | 0.81.5      | Framework mobile                               |
| `axios`                         | ^1.16.0     | Cliente HTTP para integrações externas         |
| `expo-sqlite`                   | ~15.1.4     | Banco de dados SQLite local                    |
| `react-native-paper`            | ^5.13.1     | Biblioteca de UI (Material Design 3)           |
| `@react-navigation/native`      | ^7.2.2      | Container de navegação                         |
| `@react-navigation/bottom-tabs` | ^7.4.0      | Bottom Tab Navigator                           |
| `@react-navigation/stack`       | ^7.8.11     | Stack Navigator (disponível para expansão)     |
| `react-native-gesture-handler`  | ~2.24.0     | Gestos nativos (requisito do React Navigation) |
| `react-native-reanimated`       | ~3.17.4     | Animações nativas                              |
| `react-native-safe-area-context`| 5.6.0       | Safe area / notch handling                     |
| `react-native-screens`          | ~4.10.2     | Screens nativas (performance de navegação)     |
| `@expo/vector-icons`            | ^15.0.3     | Ícones Ionicons / MaterialIcons                |

### Corrigir versões para o SDK Expo instalado (opcional)

```bash
npx expo install --fix
```

---

## 7. Organização do Projeto

### `App.js` — Providers globais

Monta a hierarquia de contextos que toda a aplicação precisa:

```
GestureHandlerRootView   ← habilita gestos nativos em toda a árvore
  SafeAreaProvider       ← distribui dimensões de safe area para os filhos
    PaperProvider        ← injeta o tema Material Design 3
      NavigationContainer← contexto de navegação
        Routes           ← define as abas da aplicação
```

### `src/services/database.js` — SQLite

- **`initDatabase()`** — cria a tabela `courses` se não existir e popula com 18 cursos (3 por área) na primeira execução.
- **`getCoursesByArea(area)`** — retorna todos os cursos ou filtra por área.
- **`searchCourses(query)`** — busca por `LIKE` em título, subtítulo e professor.

### `src/services/api.js` — Axios

Instância pré-configurada para a API REST da escola. No MVP, `submitContactForm` simula uma resposta assíncrona. Em produção bastaria trocar por `api.post('/contact', formData)`.

### `src/styles/theme.js` — Design tokens

Exporta `colors` (objeto com todas as cores) e `theme` (objeto MD3 para o PaperProvider). Alterar uma cor aqui propaga para todo o app.

---

## 8. Componentes Criados

### `CourseCard`

Props: `course` (objeto), `onPress` (função).

Renderiza o card de um curso na lista com: barra colorida de área, ícone, label de área, título, subtítulo, duração, nível e avaliação em estrelas. Ao toque chama `onPress(course)`.

### `CourseModal`

Props: `course`, `visible`, `onDismiss`.

Modal com `Portal` do React Native Paper. Exibe todos os campos do curso e dois botões:
- **Realizar Matrícula** → `Alert` de confirmação
- **Contato com a Escola** → abre `mailto:` com assunto pré-preenchido

### `AreaFilter`

Props: `selected`, `onSelect`.

`ScrollView` horizontal com chips clicáveis para filtrar cursos por área. O chip ativo tem fundo `primary`; os inativos têm borda `border`.

---

## 9. Configurações do App

### `app.json`

```jsonc
{
  "expo": {
    "name": "SENAI Cursos",          // Nome exibido no dispositivo
    "slug": "courses-app",           // Identificador único no Expo
    "plugins": ["expo-sqlite"]       // Plugin nativo necessário para o SQLite
  }
}
```

### `babel.config.js`

```js
plugins: ['react-native-reanimated/plugin']
```

O plugin do Reanimated **deve ser o último plugin** da lista. Necessário para animações nativas usadas pelo React Navigation e React Native Paper.

---

## 10. Como Testar

### Opção A — Emulador Android (Android Studio)

1. Inicie o emulador no Android Studio (Virtual Device Manager → ▶)
2. No terminal, na raiz do projeto:
   ```bash
   npm run android
   # ou
   npx expo start --android
   ```
3. O Metro Bundler abrirá e instalará o app automaticamente no emulador.

### Opção B — Dispositivo físico (Expo Go)

1. Instale o app **Expo Go** na Play Store
2. No terminal:
   ```bash
   npm start
   ```
3. Escaneie o QR Code com o app Expo Go

### Checklist de testes

- [ ] Lista de cursos carrega com `ActivityIndicator`
- [ ] Filtro por área filtra corretamente (≥ 3 cursos por área)
- [ ] Campo de busca filtra por título, subtítulo e professor
- [ ] Toque em um card abre o modal com todos os campos
- [ ] Botão "Realizar Matrícula" exibe `Alert` de confirmação
- [ ] Botão "Contato" tenta abrir o cliente de e-mail
- [ ] Formulário de contato valida campos obrigatórios
- [ ] Tela da escola exibe estatísticas, missão, valores e endereço
- [ ] App não exibe conteúdo sob a status bar (SafeAreaView ativo)
- [ ] Rotação de tela não quebra o layout

---

## Cursos Cadastrados (18 no total)

| Área              | Curso                                 | Professor            | Nível                        | Duração |
|-------------------|---------------------------------------|----------------------|------------------------------|---------|
| Front-End         | React do Zero ao Avançado             | Carlos Eduardo Silva | Iniciante ao Avançado        | 80h     |
| Front-End         | Vue.js para Desenvolvedores Web       | Ana Paula Rodrigues  | Intermediário                | 60h     |
| Front-End         | HTML5, CSS3 e JavaScript Moderno      | Lucas Mendes         | Iniciante                    | 40h     |
| Back-End          | Node.js com Express e APIs REST       | Roberto Lima         | Intermediário                | 70h     |
| Back-End          | Python com Django                     | Fernanda Costa       | Intermediário                | 80h     |
| Back-End          | Java com Spring Boot                  | Marcos Oliveira      | Avançado                     | 90h     |
| Banco de Dados    | SQL Essencial com PostgreSQL          | Juliana Ferreira     | Iniciante ao Intermediário   | 50h     |
| Banco de Dados    | MongoDB para Aplicações NoSQL         | Pedro Alves          | Intermediário                | 45h     |
| Banco de Dados    | MySQL Avançado e Performance          | Carla Santos         | Avançado                     | 60h     |
| UI/UX             | Figma do Básico ao Profissional       | Beatriz Nascimento   | Iniciante ao Avançado        | 55h     |
| UI/UX             | UX Research e Design Thinking         | Thiago Monteiro      | Intermediário                | 40h     |
| UI/UX             | Design System e Component Libraries  | Camila Duarte        | Avançado                     | 50h     |
| Projetos / Scrum  | Fundamentos do Scrum                  | André Barbosa        | Iniciante                    | 20h     |
| Projetos / Scrum  | Gestão Ágil com Kanban                | Vanessa Pereira      | Iniciante ao Intermediário   | 25h     |
| Projetos / Scrum  | SAFe: Scaled Agile Framework          | Ricardo Gomes        | Avançado                     | 35h     |
| DevOps com Nuvem  | Docker e Containerização              | Felipe Cardoso       | Intermediário                | 45h     |
| DevOps com Nuvem  | AWS para Desenvolvedores              | Natalia Ribeiro      | Intermediário ao Avançado    | 70h     |
| DevOps com Nuvem  | CI/CD com GitHub Actions              | Diego Souza          | Intermediário                | 35h     |
