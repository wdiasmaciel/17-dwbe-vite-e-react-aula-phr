# 17-dwbe-vite-e-react-aula-phr

Material:

https://app.notion.com/p/Cap-tulo-14-Autentica-o-e-Prote-o-de-Rotas-3d844ced3625806c9b57c2f65fe284d6

---

## Comandos

```bash
sudo apt update
```

```bash
sudo apt install -y nodejs
```

```bash
node -v
```

```bash
npm install -g npm@11.19.0
```

```bash
npm -v
```

```bash
npm create vite@latest
```

Ao apresentar a mensagem abaixo, pressione a tecla `y`:

```text
Need to install the following packages:
create-vite@9.4.0
Ok to proceed? (y) 
```

Em seguida, informe o nome do projeto. Exemplo:

```text
react-aula
```

Depois, selecione o framework:

```text 
React
```

Na sequência, selecione a linguagem de programação:

```text
JavaScript
```

Na pergunta seguinte, selecione o linter:

```text
ESLint
```

Na pergunta seguinte, selecione `NO`:

```text
 Add Vite DevTools?
│  ● No
```

Na pergunta abaixo, pressione a tecla `<ENTER>`, confirmando o `Yes` para a instalação:

```text
◆  Install with npm and start now?
│  ● Yes / ○ No
```

Depois da instalação, entre na pasta do projeto:

```bash
cd react-aula
```

Instale o React Router:
 
 ```text
 npm install react-router-dom
 ```

```bash
npm install
```

```bash
npm run dev
```

```bash
git add . && git commit -m "Exemplo" && git push
```

---

# Exercícios 

1. Explique o conceito de autenticação.
2. Diferencie autenticação de autorização.
3. Crie uma tela de login.
4. Crie um `AuthContext`.
5. Implemente logout.
6. Crie uma rota protegida.
7. Pesquise o funcionamento do JWT.
8. Como desafio, envie o token no cabeçalho `Authorization` de uma requisição para a API.