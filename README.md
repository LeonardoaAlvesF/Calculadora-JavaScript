# 🧮 Calculadora JS

Uma calculadora simples e intuitiva desenvolvida em HTML, CSS e JavaScript vanilla. Interface moderna com design responsivo e funcionalidades de cálculo básico.

## ✨ Funcionalidades

- ➕ Adição, subtração, multiplicação e divisão
- 🧹 Botão limpar (C) para resetar a operação
- 🎯 Interface limpa e responsiva
- ⌨️ Entrada apenas através de botões (sem edição direta)
- ⚠️ Tratamento de erros para expressões inválidas
- 🔢 Suporte a cálculos com decimais

## 🚀 Como usar

1. Clone o repositório:
```bash
git clone https://github.com/seu-usuario/calculadora-js.git
```

2. Navegue até a pasta do projeto:
```bash
cd calculadora-js
```

3. Abra o arquivo `index.html` em seu navegador:
   - Clique duplo no arquivo `index.html`
   - Ou arrastar e soltar em uma aba do navegador

## 🎮 Como funciona

- **Números**: Clique nos botões numerados (0-9) para inserir números
- **Operadores**: Clique em `+`, `-`, `*` ou `/` para escolher a operação
- **Calcular**: Clique em `=` para executar o cálculo
- **Limpar**: Clique em `C` para apagar e começar novamente

### Exemplo:
```
15 + 10 = 25
100 / 4 = 25
50 * 2 = 100
```

## 🛠️ Tecnologias utilizadas

- **HTML5**: Estrutura semântica
- **CSS3**: Estilização com Grid e animações
- **JavaScript Vanilla**: Lógica de cálculo sem dependências

## 📁 Estrutura do projeto

```
calculadora-js/
├── index.html      # Estrutura HTML com botões
├── style.css       # Estilos e layout responsivo
├── script.js       # Lógica da calculadora
└── README.md       # Este arquivo
```

## 📝 Notas técnicas

- A calculadora usa `eval()` com proteção de erro (try/catch)
- O campo de entrada é read-only (somente leitura)
- Suporta operações em cadeia (ex: 2 + 3 + 5 = 10)
- Trata automaticamente espaços em branco na entrada

## 🎨 Design

- **Tema**: Escuro (preto e cinza)
- **Paleta de cores**:
  - Botões numéricos: Cinza (#333333)
  - Operadores: Laranja (#ffa424)
  - Limpar: Cinza escuro (#727272)
  - Igual: Laranja (#FF9500)

## 💡 Possíveis melhorias futuras

- [ ] Adicionar suporte a parênteses
- [ ] Histórico de operações
- [ ] Modo claro/escuro (tema toggle)
- [ ] Suporte a teclas do teclado
- [ ] Animações mais suaves
- [ ] Substituir `eval()` por parser seguro

## 📜 Licença

Este projeto é de código aberto e está disponível sob a licença MIT.

## 👨‍💻 Autor

Desenvolvido como um projeto de aprendizado em JavaScript vanilla.

---

**Gostou do projeto?** Considere dar uma ⭐ se foi útil!
