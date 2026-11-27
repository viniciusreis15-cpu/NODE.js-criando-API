import express from "express";

// Criando a aplicação
const app = express();

// Permite receber dados em formato JSON
app.use(express.json());

// Armazenamento dos usuários
let usuarios = [];

// Rota GET
app.get('/usuarios', (req, res) => {
  res.status(200).json(usuarios);
});

// Rota POST
app.post('/usuarios', (req, res) => {
  console.log(req.body);

  usuarios.push(req.body);

  res.status(201).json({
    mensagem: "Cliente Cadastrado!"
  });
});

// Inicializando o servidor
app.listen(3000, () => {
  console.log("Servidor Rodando!");
});
