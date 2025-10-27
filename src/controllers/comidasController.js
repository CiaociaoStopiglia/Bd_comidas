// Logica (filtros), tratativa de erros e regras de negócio

import * as ComidaModel from "../models/comidasModel.js"
export const encontreTodos = async (req, res) => {
    try {
        const comidas = await ComidaModel.encontreTodos();

        if (!comidas || comidas.length === 0) {
            res.status(404).json({
                total: 0,
                mensagem: 'Nenhuma comida encontrada',
                comidas
            })
        }

        res.status (200).json({
            total: comidas.length,
            mensagem: 'Lista de comidas',
            comidas
        })
    } catch (error) {
        res.status(500).json({
            erro: 'Erro interno de servidor',
            detalhes: error.message,
            status: 500
        })

    }
}

export const encontreUm = async (req, res) => {
    try {
        const id = parseInt(req.params.id);
        const comida = await ComidaModel.encontreUm(id);

        if (!comida) {
            return res.status(404).json({
                mensagem: `comida com id ${id} não encontrada.`,
                status: 404
            });
        }

        res.status(200).json({
            message: 'comida encontrada com sucesso.',
            comida
        })
    } catch (error) {
        res.status(500).json({
            erro: 'Erro interno de servidor',
            detalhes: error.message,
            status: 500
        })
    }
}

export const criar = async (req, res) => {
    try {
        const { nome, tipo, preco, descricao } = req.body;

        const dado = { nome, tipo, preco, descricao };

        // Validação 
        const camposObrigatorios = ['nome', 'tipo', 'preco', 'descricao'];

        const faltando = camposObrigatorios.filter(campo => !dado[campo]);

        if (faltando.length > 0) {
            return res.status(400).json({
                erro: `Os seguintes campos são obrigatórios: ${faltando.join(', ')}.`
            });
        }

        // Validar se a casa é valida
        const tiposValidos = ['Salgado', 'Doce', 'Bebida', 'Principal', 'Acompanhamento'];
        if (!tiposValidos.includes(tipo)) {
            return res.status(400).json({
                erro: `Tipo de comida inválido! O tipo deve ser um de: ${tiposValidos.join(', ')}`,
                tiposValidos,
                status: 400
            });
        }

        // Eu crio o bruxo usando o Model
        const novaComida = await ComidaModel.criar(req.body)

        res.status(201).json({
            mensagem: 'Comida criada com sucesso!',
            comida: novaComida
        })

    } catch (error) {
        res.status(500).json({
            erro: 'Erro ao criar comida',
            detalhes: error.message
        })
    }
}

export const deletar = async (req, res) => {
    try {
        const id = parseInt(req.params.id);

        const comidaExiste = await comidaModel.encontreUm(id);

        if(!comidaExiste) {
            return res.status(404).json({
                erro: "comida não encontrada com esse ID",
                id: id 
            })
        }
        await comidaModel.deletar(id);

        res.status(200).json({
            mensagem: "comida deletada com sucesso",
            comidaRemovida: comidaExiste
        })

    } catch (error) {
        res.status(500).json({
            erro: 'Erro ao apagar o bruxo',
            detalhes: error.message,
        })
    }
}
    
export const atualizar = async (req, res) => {
    try {

        const id = parseInt(req.params.id);
        const dados = req.body;

        const comidaExiste = await ComidaModel.encontreUm(id);

        if (!comidaExiste) {
            return res.status(404).json({
                erro: "comida não encontrada com esse ID",
                id: id
            })
    }

    if (dados.tipo) { // Verifica se o campo 'tipo' está sendo enviado na atualização
        const tiposValidos = ['Salgado', 'Doce', 'Bebida', 'Principal', 'Acompanhamento'];
        if (!tiposValidos.includes(dados.tipo)) {
            return res.status(400).json({
                erro: `Tipo de comida inválido! O tipo deve ser um de: ${tiposValidos.join(', ')}`,
                tiposValidos,
                status: 400
            });
        }
    }
        const comidaAtualizada = await ComidaModel.atualizar(id, dados);

        res.status(200).json({
            mensagem: "Comida atualizada com sucesso",
            bruxo: comidaAtualizada
        })

} catch (error) {
    res.status(500).json({
            erro: 'Erro ao atualizar a comida',
            detalhes: error.message,
        })
    }
}