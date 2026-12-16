import { Router } from "express"
import { cadastrarAluno, listarAluno, buscarAluno, atualizarAluno, deletarAluno } from '../controllers/alunoController.js';

export const alunoRoutes = Router()

// CADASTRAR aluno
alunoRoutes.post('/', cadastrarAluno) 

// LISTAR TODOS OS alunoS
alunoRoutes.get('/', listarAluno)

// BUSCAR aluno POR ID
alunoRoutes.get('/:id', buscarAluno) 

// ATUALIZAR aluno
alunoRoutes.put('/:id', atualizarAluno)

// DELETAR aluno
alunoRoutes.delete('/:id', deletarAluno)
