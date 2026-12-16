import { Router } from "express"
import { cadastrarLivro, listarLivros, buscarLivro, atualizarLivro, deletarLivro } from '../controllers/LivroController.js';

export const livroRoutes = Router()

// CADASTRAR LIVRO
livroRoutes.post('/', cadastrarLivro) 

// LISTAR TODOS OS LIVROS
livroRoutes.get('/', listarLivros)

// BUSCAR LIVRO POR ID
livroRoutes.get('/:id', buscarLivro) 

// ATUALIZAR LIVRO
livroRoutes.put('/:id', atualizarLivro)

// DELETAR LIVRO
livroRoutes.delete('/:id', deletarLivro)
