# Estrutura do Projeto

```
/src
  /screens         # Telas do app (Login, Cadastro, Perfil, Matchs)
  /navigation       # Configuração de rotas
  /components       # Componentes reutilizáveis (futuro)
App.tsx             # Entry point
```

- Todas as telas ficam em `src/screens`.
- A navegação está em `src/navigation/AppNavigator.tsx`.
- O `App.tsx` importa o AppNavigator.
