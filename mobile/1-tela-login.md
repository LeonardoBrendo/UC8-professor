# 1 — Tela de Login (autenticação com o backend)

Este documento explica os arquivos criados para a tela de Login (e o fluxo
de cadastro que acompanha ela), como eles se conectam entre si, e dá uma
explicação rápida dos arquivos de configuração que já vinham no projeto
(`.eslintrc.js`, `.prettierrc.js`, etc).

---

## 1. Estrutura de pastas criada dentro de `src/`

```
src/
├── components/
│   └── CarroCard.tsx
├── config/
│   ├── api.ts
│   └── theme.ts
├── contexts/
│   └── AuthContext.tsx
├── navigation/
│   └── types.ts
├── screens/
│   ├── LoginScreen.tsx
│   ├── RegistroScreen.tsx
│   └── HomeScreen.tsx
├── services/
│   ├── authService.ts
│   └── carroService.ts
└── types/
    └── index.ts
```

A ideia é separar cada responsabilidade em sua própria pasta:

- **`types`** → "formato" dos dados (o que é um Carro, uma Pessoa, etc).
- **`config`** → coisas fixas do app (endereço da API, cores).
- **`services`** → quem efetivamente faz `fetch()` para o backend.
- **`contexts`** → estado global (quem está logado).
- **`navigation`** → quais telas existem e o que cada uma recebe.
- **`components`** → pedaços de UI reutilizáveis.
- **`screens`** → telas completas, montadas com os pedaços acima.

---

## 2. Explicação de cada arquivo

### `src/types/index.ts`
Define os "formatos" (tipos TypeScript) usados em várias partes do app:

- `Pessoa` — dono de um carro (`id`, `nome`, `email`).
- `Carro` — um carro vindo da API (`marca`, `modelo`, `ano`, `cor`, `placa`, `pessoa`).
- `CarrosResponse` — resposta paginada de `GET /carros` (`total`, `page`, `limit`, `data`).
- `LoginResponse` — resposta de `POST /auth/login` (`token`, `refreshToken`).
- `RegistroPayload` — corpo enviado para `POST /auth/registro`.

Mantendo esses tipos num só lugar, evitamos repetir a mesma "forma" de
objeto em vários arquivos — e o TypeScript nos avisa se usarmos um campo
errado.

### `src/config/api.ts`
Guarda o endereço base do backend (`API_URL`). É o **único lugar** que
muda dependendo de onde o app está rodando:

- Emulador Android → `http://10.0.2.2:3000`
- Simulador iOS → `http://localhost:3000`
- Celular físico → `http://SEU_IP_NA_REDE:3000`

Os `services` (próximo item) sempre montam a URL como
`` `${API_URL}/algumacoisa` ``.

### `src/config/theme.ts`
Paleta de cores do app (`azulEscuro`, `laranja`, `branco`, etc). Todas as
telas importam essas cores de `colors`, em vez de escrever códigos hexadecimais
soltos — assim, para trocar a identidade visual do app, basta editar este
arquivo.

### `src/navigation/types.ts`
Define `RootStackParamList`: a lista de telas que existem (`Login`,
`Registro`, `Home`) e os parâmetros que cada uma recebe (nenhum, no nosso
caso — todas são `undefined`). Esse tipo é usado pelo `App.tsx` (para criar
o `Stack.Navigator`) e por cada tela (para tipar `navigation` e `route`).

### `src/services/authService.ts`
Funções que conversam com as rotas `/auth` do backend:

- `login(email, senha)` → `POST /auth/login`. Se der erro, lança uma
  `Error` com a mensagem que o backend mandou em `{ erro: '...' }`.
  Se der certo, devolve `{ token, refreshToken }`.
- `registrar(dados)` → `POST /auth/registro` (rota pública, usada pela
  tela de cadastro). Se der erro, lança `Error` com a mensagem do backend.

Telas **não** chamam `fetch` diretamente — elas chamam essas funções.

### `src/services/carroService.ts`
- `listarCarros(token)` → `GET /carros`, enviando
  `Authorization: Bearer <token>` no header (rota protegida). Devolve um
  `CarrosResponse`.

### `src/contexts/AuthContext.tsx`
Guarda o estado de "quem está logado" para o app inteiro, usando o
[Context API](https://react.dev/reference/react/createContext) do React:

- `token: string | null` — `null` enquanto não logado.
- `entrar(email, senha)` — chama `authService.login`, e se der certo
  guarda o `token` retornado.
- `sair()` — limpa o `token` (logout).
- `useAuth()` — hook que qualquer tela usa para ler `token`/chamar
  `entrar`/`sair`, sem precisar passar nada via props.

> O token fica só em memória (`useState`). Ao fechar o app, é preciso
> logar de novo — proposital, para manter o exemplo simples.

### `src/components/CarroCard.tsx`
Componente "burro" (sem lógica, só exibição): recebe um `carro` via props
e mostra marca/modelo, placa, ano, cor e o nome do dono. É reaproveitado
dentro da `FlatList` da `HomeScreen`.

### `src/screens/LoginScreen.tsx`
Tela inicial do app:

- Campos de e-mail e senha.
- Botão "Entrar" → chama `useAuth().entrar(email, senha)`.
  - Enquanto espera a resposta, mostra um spinner (`ActivityIndicator`).
  - Se der erro, mostra a mensagem em vermelho.
- Link "Não tem conta? Cadastre-se" → `navigation.navigate('Registro')`.

### `src/screens/RegistroScreen.tsx`
Formulário de cadastro de uma nova pessoa:

- Campos: nome, e-mail, senha, idade, altura (obrigatórios) e
  profissão/cidade (opcionais).
- Botão "Cadastrar" → chama `registrar(dados)` (de `authService`).
- Em caso de sucesso, mostra uma mensagem e um botão "Ir para o login"
  → `navigation.navigate('Login')`.
- Link "Já tem conta? Entrar" → volta para `Login`.

### `src/screens/HomeScreen.tsx`
Tela exibida **depois** do login:

- No `useEffect` (ao montar a tela), chama `listarCarros(token)`.
- Trata os 3 estados clássicos de quem consome API:
  1. **Carregando** → spinner.
  2. **Erro** → mensagem + botão "Tentar novamente".
  3. **Sucesso** → `FlatList` de `CarroCard`.
- Botão "Sair" → chama `useAuth().sair()`, o que desloga o usuário.

### `App.tsx`
Ponto de entrada do app. Monta a árvore de providers e decide qual tela
mostrar:

```
SafeAreaProvider
└── AuthProvider                 (fornece o useAuth())
    └── NavigationContainer
        └── Rotas                (escolhe as telas com base no token)
```

Dentro de `Rotas`:

- **Sem token** → `Stack.Navigator` com `LoginScreen` e `RegistroScreen`.
- **Com token** → `Stack.Navigator` só com `HomeScreen`.

Quando `entrar()` define o token, o React re-renderiza `Rotas` e o app
troca de tela automaticamente — não é preciso chamar `navigation.navigate()`
manualmente para ir para a Home.

---

## 3. Fluxo completo — Login

```
LoginScreen
  (usuário digita email/senha e toca em "Entrar")
        │
        ▼
useAuth().entrar(email, senha)      <- AuthContext.tsx
        │
        ▼
authService.login(email, senha)     <- services/authService.ts
        │  fetch POST  ${API_URL}/auth/login
        ▼
   Backend (/auth/login)
        │  responde { token, refreshToken }  ou  { erro: '...' }
        ▼
AuthContext guarda o token (setToken)
        │
        ▼
App.tsx -> Rotas detecta "token truthy"
        │
        ▼
HomeScreen é exibida
        │  useEffect -> listarCarros(token)  <- services/carroService.ts
        ▼
   Backend (/carros, com Authorization: Bearer <token>)
        │  responde { data: Carro[], total, page, limit }
        ▼
FlatList renderiza um CarroCard para cada carro
```

## 4. Fluxo completo — Cadastro

```
LoginScreen
  (usuário toca em "Cadastre-se")
        │  navigation.navigate('Registro')
        ▼
RegistroScreen
  (usuário preenche o formulário e toca em "Cadastrar")
        │
        ▼
authService.registrar(dados)
        │  fetch POST  ${API_URL}/auth/registro
        ▼
   Backend (/auth/registro)
        │  sucesso (sem token — precisa logar depois)
        ▼
RegistroScreen mostra "Cadastro concluído!"
        │  usuário toca em "Ir para o login"
        ▼
navigation.navigate('Login')  -> volta para o fluxo de Login acima
```

---

## 5. Arquivos de configuração do projeto

Esses arquivos já existiam (vieram do template padrão do React Native) —
seguem explicações rápidas do que cada um faz:

### `.eslintrc.js`
```js
module.exports = {
  root: true,
  extends: '@react-native',
};
```
Configura o **ESLint**, ferramenta que analisa o código e avisa sobre
erros comuns, más práticas e estilo (ex: hooks usados errado, variáveis não
usadas). `extends: '@react-native'` usa o conjunto de regras recomendado
pelo time do React Native.

### `.prettierrc.js`
```js
module.exports = {
  arrowParens: 'avoid',
  singleQuote: true,
  trailingComma: 'all',
};
```
Configura o **Prettier**, que formata automaticamente o código (indentação,
aspas, ponto e vírgula). Aqui ele está configurado para usar aspas simples
(`'texto'`), não colocar parênteses em parâmetros únicos de arrow function
(`x => x`, não `(x) => x`) e sempre deixar vírgula após o último item de
listas/objetos.

### `.watchmanconfig`
```json
{}
```
Configuração do **Watchman**, programa da Meta que fica observando os
arquivos do projeto e avisa o Metro (o "servidor" do React Native) quando
algo muda, para recarregar o app automaticamente. O arquivo vazio significa
"usar as configurações padrão".

### `babel.config.js`
```js
module.exports = {
  presets: ['module:@react-native/babel-preset'],
};
```
Configura o **Babel**, que transforma o código moderno (TypeScript, JSX,
recursos novos do JavaScript) em algo que o motor JS do React Native
consegue executar. O preset `@react-native/babel-preset` já traz tudo que
o RN precisa (suporte a JSX, TypeScript, etc).

### `Gemfile`
Lista as dependências **Ruby** usadas pelo lado iOS do projeto — o
CocoaPods (gerenciador de dependências do iOS) é escrito em Ruby. Só é
relevante se você for compilar o app para iOS (em um Mac).

### `jest.config.js`
```js
module.exports = {
  preset: '@react-native/jest-preset',
};
```
Configura o **Jest**, o framework de testes automatizados. O preset
`@react-native/jest-preset` ensina o Jest a entender componentes React
Native (que normalmente não funcionariam em um ambiente Node puro).

### `metro.config.js`
Configura o **Metro**, o "servidor de desenvolvimento" do React Native —
ele empacota (bundla) o código JS/TS e o serve para o app no
emulador/celular, com hot-reload. Nesse projeto há um ajuste extra:
`unstable_enablePackageExports: false`, necessário porque o pacote
`@react-navigation/elements` usa um recurso (`exports` do `package.json`)
que confunde o Metro na resolução de alguns assets (ícones).

### `tsconfig.json`
```json
{
  "extends": "@react-native/typescript-config",
  "compilerOptions": {
    "types": ["jest"]
  },
  "include": ["**/*.ts", "**/*.tsx"],
  "exclude": ["**/node_modules", "**/Pods"]
}
```
Configura o **TypeScript**: quais regras de tipagem usar
(`@react-native/typescript-config`, o padrão do RN), quais arquivos checar
(`.ts`/`.tsx`) e quais ignorar (`node_modules`, `Pods`). `"types": ["jest"]`
adiciona os tipos globais do Jest (`describe`, `it`, `expect`...) para os
arquivos de teste.
