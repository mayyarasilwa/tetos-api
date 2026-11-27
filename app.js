const express = require("express");
const cors = require("cors");
const niveisRoutes = require("./src/routes/niveisRoutes");
const imoveisTipoRoutes = require("./src/routes/imoveisTipoRoutes");
const usuariosRoutes = require("./src/routes/usuariosRoutes");
const locatariosRoutes = require("./src/routes/locatariosRoutes");
const imoveisRoutes = require("./src/routes/imoveisRoutes");
const manutencoesRoutes = require("./src/routes/manutencoesRoutes");
const historicoImovelRoutes = require("./src/routes/historicoImovelRoutes");
const { login } = require("./src/controllers/usuariosController");
const { usuarioAutenticado } = require("./src/middlewares/usuarioMiddlewares");

const app = express();

app.use(cors()); //permite que requisições externas acessem as rotas
app.use(express.json()); //transforma o JSON do corpo da requisição em JS
app.use("/uploads", express.static("uploads"));

app.get("/", (req, res) => {
    res.send("Olá mundo");
});

app.post("/login", login);

app.use("/niveis", niveisRoutes);
app.use("/imoveis-tipo", usuarioAutenticado, imoveisTipoRoutes);
app.use("/locatarios", usuarioAutenticado, locatariosRoutes);
app.use("/imoveis", usuarioAutenticado, imoveisRoutes);
app.use("/usuarios", usuariosRoutes);
app.use("/manutencoes", usuarioAutenticado, manutencoesRoutes);
app.use("/historico-imovel", usuarioAutenticado, historicoImovelRoutes);

app.listen(3000, () => {
    console.log("Servidor on: http://localhost:3000");
});