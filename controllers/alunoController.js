import { Aluno } from '../models/Aluno.js';

// CADASTRAR ALUNO
export async function cadastrarAluno(req, res) {
    const { nome, email } = req.body;

    try {
        const alunoCadastrado = await Aluno.create({
            nome,
            email
        });

        return res.status(201).json(alunoCadastrado);

    } catch (error) {
        console.error(error.message);
        return res.status(500).json({ error: 'Erro ao cadastrar o aluno' });
    }
}
// LISTAR ALUNO
export async function listarAluno(req, res) {
    try {
        const aluno = await Aluno.findAll();

        return res.status(200).json(aluno);

    } catch (error) {
        console.error(error.message);
        return res.status(500).json({ error: 'Erro ao buscar aluno' });
    }
}

// BUSCAR aluno POR ID
export async function buscarAluno(req, res) {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({ message: 'ID inválido' });
    }

    try {
        const aluno = await Aluno.findByPk(id);

        if (!aluno) {
            return res.status(404).json({ message: 'aluno não encontrado' });
        }

        return res.status(200).json(aluno);

    } catch (error) {
        console.error(error.message);
        return res.status(500).json({ message: 'Erro ao buscar aluno' });
    }
}

// ATUALIZAR aluno
export async function atualizarAluno(req, res) {
    const id = Number(req.params.id);
    const { titulo, autor, anoPublicacao } = req.body;

    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({ message: 'ID inválido' });
    }

    try {
        const aluno = await Aluno.findByPk(id);

        if (!aluno) {
            return res.status(404).json({ message: 'aluno não encontrado' });
        }

        await aluno.update({
            nome,
            email
        });

        return res.status(200).json(aluno);

    } catch (error) {
        console.error(error.message);
        return res.status(500).json({ message: 'Erro ao atualizar aluno' });
    }
}

// DELETAR aluno
export async function deletarAluno(req, res) {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({ message: 'ID inválido' });
    }

    try {
        const aluno = await Aluno.findByPk(id);

        if (!aluno) {
            return res.status(404).json({ message: 'aluno não encontrado' });
        }

        await aluno.destroy();

        return res.status(200).json({
            message: 'aluno deletado com sucesso'
        });

    } catch (error) {
        console.error(error.message);
        return res.status(500).json({ message: 'Erro ao deletar o aluno' });
    }
}
