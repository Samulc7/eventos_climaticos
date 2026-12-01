# 🌦️ API de Eventos Climáticos

Projeto desenvolvido na disciplina de Programação Back-End (PBE), referente à Aula 09 – Conexão com Banco de Dados, com o objetivo de desenvolver uma API integrada a um banco de dados relacional para gerenciamento de eventos climáticos.

## 📖 Sobre o projeto

A aplicação consiste em um sistema de registro de eventos climáticos, permitindo armazenar e consultar informações sobre diferentes ocorrências meteorológicas.

O projeto utiliza uma API REST desenvolvida com Node.js e Express, conectada ao banco de dados MariaDB. Os dados são organizados em duas tabelas principais:

- **Usuários:** armazena nome, e-mail e senha dos usuários cadastrados.
- **Eventos:** registra cidade, tipo de evento, temperatura máxima, data, nível de impacto e o usuário responsável pelo registro.

A integração com o banco de dados permite manter as informações armazenadas de forma persistente, utilizando o relacionamento entre as tabelas por meio de uma chave estrangeira.

## 🛠️ Tecnologias utilizadas

- **JavaScript** — linguagem utilizada na programação do back-end.
- **Node.js** — ambiente de execução JavaScript.
- **Express** — framework utilizado para criação das rotas e do servidor.
- **MariaDB** — sistema de gerenciamento do banco de dados.
- **MySQL** — biblioteca utilizada para conectar a aplicação ao banco de dados.
- **Thunder Client** — extensão utilizada para testar as requisições HTTP.
- **XAMPP** — ambiente utilizado para gerenciar o banco de dados.
- **Visual Studio Code** — editor utilizado no desenvolvimento.

## 🚀 Como executar

### 1. Instalar as dependências

```bash
npm install
```

### 2. Configurar o banco de dados

Acesse o phpMyAdmin e execute o script `db/script.sql` para criar o banco de dados `registros_climaticos`, suas tabelas e inserir os dados iniciais.

Verifique também as configurações de conexão no arquivo `src/db.js`.

### 3. Iniciar o servidor

```bash
node server.js
```

Após iniciar, a API estará disponível em `http://localhost:3000`.

## 🔄 Rotas da API

| **Método** | **Rota** | **Descrição** |
|---|---|---|
| `GET` | `/` | Verificar funcionamento da API. |
| `POST` | `/usuarios` | Cadastrar um usuário. |
| `GET` | `/usuarios` | Consultar usuários cadastrados. |
| `POST` | `/eventos` | Registrar um evento climático. |
| `GET` | `/eventos` | Consultar eventos registrados. |

## 🧪 Testes no Thunder Client

### Testar rota inicial

Verificação da resposta do servidor.

### Cadastrar usuário

![Cadastrar Usuários](CadastrarUsuarios.png)

### Listar usuários

![Buscar Usuários](BuscarUsuarios.png)

### Cadastrar evento

![Cadastrar Eventos](CadastrarEventos.png)

### Listar eventos

![Buscar Eventos](BuscarEventos.png)

## 📐 Diagramas do projeto

### MER/DER Conceitual

![DER Conceitual](mer_der_conceitual.png)

### MER/DER Lógico

![DER Lógico](<mer_der_logico (1).png>)

## 🎯 Objetivos de aprendizagem

- Desenvolver uma API utilizando Node.js e Express.
- Realizar conexão com banco de dados MariaDB.
- Criar tabelas e relacionamentos utilizando SQL.
- Implementar operações de cadastro e consulta.
- Compreender o funcionamento de chaves primárias e estrangeiras.
- Aplicar a organização MVC no desenvolvimento back-end.
- Testar requisições HTTP utilizando Thunder Client.
- Desenvolver diagramas para representar a estrutura do sistema.

---
