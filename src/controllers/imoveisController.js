const PRISMA = require("../services");

async function buscar(req, res){
    try {
        const linhas = await PRISMA.imoveis.findMany({
            include: {
                imoveis_tipo: {
                    select: {
                        nome: true
                    }
                },
                locatarios: {
                    select: {
                        nome: true
                    }
                }
            }
        });

        res.json(linhas);
    } catch (error) {
        res.json({
            type: "error",
            description: error.message
        });
    }
}

async function criar(req, res){
    try {
        const dados = req.body;

        await PRISMA.imoveis.create({
            data: {
                ...dados,
                imagem: req.file ? req.file.filename : null,
                quartos: Number(dados.quartos),
                banheiros: Number(dados.banheiros),
                suites: Number(dados.suites),
                garagens: Number(dados.garagens || 0),
                metragem: Number(dados.metragem),
                valor_aluguel: Number(dados.valor_aluguel),
                matricula: dados.matricula ? Number(dados.matricula) : null,
                iptu: dados.iptu ? Number(dados.iptu) : null,
                valor_condominio: dados.valor_condominio ? Number(dados.valor_condominio) : null,
                locatario_id: dados.locatario_id || null
            }
        });

        res.json({
            type: "success",
            description: "Registro criado com sucesso."
        });

    } catch (error) {
        res.json({
            type: "error",
            description: error.message
        });
    }
}

async function editar(req, res){
    try {
        const { id: idFormulario, ...dados } = req.body;
        const { id } = req.params;

        await PRISMA.imoveis.update({
            where: {
                id
            },
            data: {
                ...dados,
                quartos: Number(dados.quartos),
                banheiros: Number(dados.banheiros),
                suites: Number(dados.suites),
                garagens: Number(dados.garagens || 0),
                metragem: Number(dados.metragem),
                valor_aluguel: Number(dados.valor_aluguel),
                matricula: dados.matricula ? Number(dados.matricula) : null,
                iptu: dados.iptu ? Number(dados.iptu) : null,
                valor_condominio: dados.valor_condominio ? Number(dados.valor_condominio) : null,
                locatario_id: dados.locatario_id || null
            }
        });

        res.json({
            type: "success",
            description: "Registro atualizado com sucesso."
        });

    } catch (error) {
        res.json({
            type: "error",
            description: error.message
        });
    }
}

async function deletar(req, res){
    try {
        const { id } = req.params;

        await PRISMA.imoveis.delete({
            where: {
                id
            }
        });

        res.json({
            type: "success",
            description: "Registro deletado com sucesso."
        });

    } catch (error) {
        res.json({
            type: "error",
            description: error.message
        });
    }
}

module.exports = {
    buscar,
    criar,
    editar,
    deletar
}