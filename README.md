# PokéWorld 🎮

[![React](https://img.shields.io/badge/React-18.3.1-61DAFB?logo=react)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-5.4.2-646CFF?logo=vite)](https://vitejs.dev)
[![Node](https://img.shields.io/badge/Node-18+-339933?logo=node.js)](https://nodejs.org)
[![Status](https://img.shields.io/badge/Status-Completo-brightgreen)]()

Pokédex interativa e responsiva construída com **React 18** + **Vite**, consumindo dados da [PokéAPI](https://pokeapi.co/). Explore 300 Pokémon com busca em tempo real, filtros avançados, modo favoritos e interface acessível.

## ✨ Funcionalidades

| Funcionalidade | Descrição |
|---|---|
| 🔍 **Busca em Tempo Real** | Encontre Pokémon por nome ou número instantaneamente |
| 🏷️ **Filtros Avançados** | Geração (Gen I–IV) + 18 tipos de Pokémon |
| 📊 **Ordenação** | Por Nº, Nome, HP ou Ataque |
| 📱 **Modal Detalhado** | Stats completos com barras animadas, habilidades, altura e peso |
| ⌨️ **Navegação por Teclado** | Setas (← →) para navegar, Esc para fechar |
| ⭐ **Sistema de Favoritos** | Salve seus Pokémon favoritos com notificações toast |
| 🎨 **Loading States** | Skeleton loading elegante durante o carregamento |
| 📲 **Totalmente Responsivo** | Funciona perfeitamente em mobile, tablet e desktop |
| ♿ **Acessibilidade** | ARIA roles, aria-label, aria-pressed, aria-live |
| ⚡ **Performance** | 300 Pokémon carregados em paralelo com otimizações

## 🚀 Como rodar

### Pré-requisitos
- [Node.js](https://nodejs.org/) versão 18 ou superior
- npm (vem com Node.js) ou yarn

### Instalação rápida

```bash
# Clonar o repositório
git clone https://github.com/seu-usuario/pokeworld.git
cd pokeworld

# Instalar dependências
npm install

# Iniciar servidor de desenvolvimento
npm run dev
```

Acesse no navegador: **[http://localhost:5173](http://localhost:5173)**

### Build para produção

```bash
# Gerar arquivos otimizados para produção
npm run build

# Preview do build de produção
npm run preview
```

## 📖 Como usar

### Buscar Pokémon
- Digite o **nome** ou **número** do Pokémon na barra de busca
- Os resultados aparecem em tempo real

### Filtrar por Tipo
- Clique nos badges de tipo na seção "Filtros por Tipo"
- Combine múltiplos tipos (funciona com AND)

### Filtrar por Geração
- Selecione a geração desejada no dropdown (Gen I–IV)

### Ordenar Resultados
- Use o dropdown de ordenação para classificar por:
  - Número (Nº)
  - Nome (A-Z)
  - HP (vida)
  - Ataque

### Ver Detalhes
- Clique em qualquer card de Pokémon para abrir o modal
- Use as setas do teclado (**← →**) para navegar entre Pokémon
- Pressione **Esc** para fechar

### Adicionar Favoritos
- Clique no ⭐ (star) no card ou modal
- Seus favoritos são salvos localmente no navegador
- Uma notificação confirma a ação

## 📁 Estrutura do Projeto

```
pokeworld/
├── public/
│   └── pokeball.svg          # Favicon
├── src/
│   ├── components/
│   │   ├── Header.jsx         # Navbar com busca e filtros de geração
│   │   ├── Header.module.css
│   │   ├── PokemonCard.jsx    # Card individual do Pokémon
│   │   ├── PokemonCard.module.css
│   │   ├── PokemonModal.jsx   # Modal com detalhes completos
│   │   ├── PokemonModal.module.css
│   │   ├── TypeFilters.jsx    # Filtros por tipo
│   │   ├── TypeFilters.module.css
│   │   ├── Toast.jsx          # Notificações
│   │   └── Toast.module.css
│   ├── hooks/
│   │   ├── usePokeAPI.js      # Fetch de dados da PokéAPI
│   │   ├── useFavorites.js    # Gerenciamento de favoritos
│   │   └── useToast.js        # Sistema de notificações
│   ├── utils/
│   │   └── constants.js       # Cores, tipos, ranges de geração
│   ├── styles/
│   │   └── global.css         # Estilos globais
│   ├── App.jsx                # Componente raiz
│   ├── App.module.css
│   └── main.jsx               # Entry point
├── index.html
├── vite.config.js
└── package.json
```

## 🛠 Tecnologias

| Tech | Versão | Propósito |
|---|---|---|
| **React** | 18.3.1 | Biblioteca UI para componentes interativos |
| **Vite** | 5.4.2 | Build tool rápido e moderno |
| **CSS Modules** | Nativo | Estilização com escopo local |
| **PokéAPI** | v2 | API REST com dados de 1000+ Pokémon |
| **Google Fonts** | - | Kanit (headings) + Nunito (body) |

### Dependências de Produção
- `react`: UI library
- `react-dom`: Renderização no DOM

### Dependências de Desenvolvimento
- `vite`: Build tool e dev server
- `@vitejs/plugin-react`: Plugin React para Vite

## 🔧 API Reference

### Hooks Customizados

#### `usePokeAPI()`
Gerencia o fetch de dados da PokéAPI com cache e carregamento paralelo.

```javascript
const { pokemon, loading, error, filteredPokemon } = usePokeAPI();
```

**Retorna:**
- `pokemon`: Array de todos os Pokémon (300 items)
- `loading`: boolean indicando carregamento
- `error`: string de erro (se houver)
- `filteredPokemon`: Array filtrado por geração/tipo

#### `useFavorites()`
Gerencia favoritos no localStorage.

```javascript
const { favorites, toggleFavorite, isFavorite } = useFavorites();
```

**Métodos:**
- `toggleFavorite(id)`: Adiciona/remove favorito
- `isFavorite(id)`: Verifica se é favorito

#### `useToast()`
Sistema de notificações tipo toast.

```javascript
const { showToast, toasts } = useToast();

showToast('Mensagem', 'success'); // 'success' | 'error' | 'info'
```

## 🐛 Troubleshooting

### A PokéAPI está lenta?
- A API pode ter rate limits. Aguarde alguns segundos antes de fazer novas requisições.
- Tente atualizar a página (F5).

### Favoritos não estão sendo salvos?
- Verifique se o localStorage está habilitado no navegador.
- Verifique o console do navegador (F12) para erros.

### Modal não responde ao teclado?
- Certifique-se de que o foco está no modal (clique nele primeiro).
- Tente pressionar Esc para fechar.

### Build não funciona?
```bash
# Limpar cache e reinstalar dependências
rm -r node_modules package-lock.json
npm install
npm run build
```

## 📝 Licença

Este projeto é distribuído sob a licença **MIT**. Veja o arquivo [LICENSE](./LICENSE) para mais detalhes.

## 🤝 Contribuindo

Contribuições são bem-vindas! Para contribuir:

1. **Fork** o repositório
2. **Crie** uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. **Commit** suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. **Push** para a branch (`git push origin feature/AmazingFeature`)
5. **Abra** um Pull Request

### Ideias de Melhorias
- [ ] Filtro por stats (HP, Ataque, Defesa, etc.)
- [ ] Animações de evolução
- [ ] Dark mode
- [ ] Comparador de Pokémon
- [ ] Movimentos e ataques detalhados
- [ ] Suporte a múltiplos idiomas

## 👨‍💻 Autor

Desenvolvido com ❤️ usando React + Vite

---

**⭐ Se gostou, deixe uma star! Isso nos motiva! ⭐**
