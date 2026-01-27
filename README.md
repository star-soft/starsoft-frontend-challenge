# 🚀 StarSoft - NFT
Uma Landing Page moderna para listagem de produtos NFT, focada em uma experiência de compra fluida e arquitetura escalável.

📋 Funcionalidades

● Listagem de Produtos: Exibição dinâmica de NFTs.

● Gerenciamento de Carrinho: Adição de produtos, controle de quantidade (aumentar/diminuir) e remoção de itens.

● Persistência de Dados: Todos os itens do carrinho são persistidos no localStorage, garantindo que os dados não sejam perdidos ao recarregar a página.

## 🛠️ Tecnologias e Arquitetura

### Estado Global com Redux
Optei pelo Redux para o gerenciamento de estado global. Esta escolha foi estratégica: como foi meu primeiro contato com a ferramenta, busquei entender a base e o fluxo de dados (actions, reducers, store) para consolidar o aprendizado em um cenário real.

### Qualidade de Código e Engenharia

Para manter o projeto sustentável e profissional, apliquei:

● <b>Clean Code:</b> Organização em camadas como Service Layers, Hooks, Store, Providers e Helpers.

●  <b>Padronização:</b> Configuração rigorosa de ESLint e Prettier.

● <b>Git Hooks com Husky:</b> Utilizado para garantir a segurança nos commits e a aplicação de Conventional Commits.

## Testes Automatizados

A aplicação conta com uma suíte de testes abrangente utilizando <b>Jest</b> e <b>React Testing Library:</b> 

● <b>Testes Unitários:</b> Verificação se as informações do produto são renderizadas corretamente.

● <b>Testes de Integração:</b>  Teste do fluxo completo de manipulação de quantidades e exclusão de produtos.

## 🐳 Como Executar

 docker compose up -d
 
 Em seguida acessar o host: http://localhost:8080/
