function validarDados(req, res, next) {
    const colunas = [
        "descricao",
        "valor",
        "data",
        "imovel_id"
    ];

    const dados = req.body;

    let campoAusentes = colunas.filter(
        chave => !Object.keys(dados).includes(chave)
    );

    if (campoAusentes.length > 0) {
        return res.status(400).json({
            type: "warning",
            description: `Campos não informados: ${campoAusentes.join(", ")}`
        });
    }

    next();
}

module.exports = { validarDados }