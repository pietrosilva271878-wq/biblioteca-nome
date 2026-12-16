
import { Livro } from '../models/Livro.js';

// CADASTRAR LIVRO
export async function cadastrarLivro(req, res) {
    const { titulo, autor, anoPublicacao } = req.body;

    try {
        const livroCadastrado = await Livro.create({
            titulo,
            autor,
            anoPublicacao
        });

        return res.status(201).json(livroCadastrado);

    } catch (error) {
        console.error(error.message);
        return res.status(500).json({ error: 'Erro ao cadastrar livro' });
    }
}

// LISTAR LIVROS
export async function listarLivros(req, res) {
    try {
        const livros = await Livro.findAll();

        return res.status(200).json(livros);

    } catch (error) {
        console.error(error.message);
        return res.status(500).json({ error: 'Erro ao buscar livros' });
    }
}

// BUSCAR LIVRO POR ID
export async function buscarLivro(req, res) {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({ message: 'ID inválido' });
    }

    try {
        const livro = await Livro.findByPk(id);

        if (!livro) {
            return res.status(404).json({ message: 'Livro não encontrado' });
        }

        return res.status(200).json(livro);

    } catch (error) {
        console.error(error.message);
        return res.status(500).json({ message: 'Erro ao buscar livro' });
    }
}

// ATUALIZAR LIVRO
export async function atualizarLivro(req, res) {
    const id = Number(req.params.id);
    const { titulo, autor, anoPublicacao } = req.body;

    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({ message: 'ID inválido' });
    }

    try {
        const livro = await Livro.findByPk(id);

        if (!livro) {
            return res.status(404).json({ message: 'Livro não encontrado' });
        }

        await livro.update({
            titulo,
            autor,
            anoPublicacao
        });

        return res.status(200).json(livro);

    } catch (error) {
        console.error(error.message);
        return res.status(500).json({ message: 'Erro ao atualizar livro' });
    }
}

// DELETAR LIVRO
export async function deletarLivro(req, res) {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({ message: 'ID inválido' });
    }

    try {
        const livro = await Livro.findByPk(id);

        if (!livro) {
            return res.status(404).json({ message: 'Livro não encontrado' });
        }

        await livro.destroy();

        return res.status(200).json({
            message: 'Livro deletado com sucesso'
        });

    } catch (error) {
        console.error(error.message);
        return res.status(500).json({ message: 'Erro ao deletar o livro' });
    }
}
