CHECKPOINT — PilgrimMobile (Expo/TypeScript)

Objetivo do app:
- App em React Native (Expo) que consome e exibe informações de um JSON hospedado no GitHub Pages.

Ambiente local:
- Node.js: v23.11.0
- Expo CLI (usando npx expo ...)
- Expo Go instalado no celular
- VS Code

Extensões do VS Code instaladas:
- ES7+ React/Redux/React-Native snippets
- React Native Tools
- Prettier - Code Formatter

Projeto:
- Caminho no PC: C:\Users\igsouza\source\GitHub\PilgrimReact\src\PilgrimMobile
- Linguagem: TypeScript
- Estrutura de pastas:
  PilgrimMobile\app\components
  PilgrimMobile\app\hooks
  PilgrimMobile\app\navigation
  PilgrimMobile\app\screens
  PilgrimMobile\app\services
  PilgrimMobile\assets\images

Dependências já instaladas no projeto:
- @react-navigation/native
- @react-navigation/native-stack
- react-native-screens (via npx expo install)
- react-native-safe-area-context (via npx expo install)
- expo-constants (via npx expo install)

Configuração do app:
- app.json contém em expo.extra:
  API_URL = "https://roginaro.github.io/dados/dados.json"

Backend/JSON público:
- URL: https://roginaro.github.io/dados/dados.json
- Formato: array de itens com { id, title, address, phone, more }
- Exemplo atual: 3 itens fake (Café Central, Livraria Horizonte, Restaurante Maré Alta)

Estado atual do código:
- App.tsx lê API_URL de Constants.expoConfig?.extra.API_URL
- Navegação (stack) configurada (arquivo em app/navigation/)
- HomeScreen (em app/screens/HomeScreen.tsx) faz fetch do JSON e renderiza os itens (title, address, phone, more)
- App funcionando no Expo Go (lista aparece ok)

Como rodar:
1) Abrir a pasta raiz do projeto (a que tem app.json e package.json)
2) npx expo start -c
3) Escanear o QR code no Expo Go

Próximos passos (sugeridos):
- (Rápido) Tornar o "phone" clicável para abrir o discador (Linking.openURL('tel:...'))
- (Rápido) Tornar o "address" clicável para abrir no Maps
- (Opcional) Criar componente <PlaceCard /> em app/components para limpar a HomeScreen
- (Opcional) Adicionar react-native-gesture-handler e react-native-reanimated se formos usar gestos/animações

Observações:
- Caso o fetch falhe, conferir se a URL em app.json (expo.extra.API_URL) está correta e reiniciar com cache limpo (-c).
- JSON do GitHub Pages precisa ser servido via HTTPS (ok) para evitar CORS.
