
import express from 'express'
import { sequelize } from './database.js'
import {livroRoutes} from './routes/livroRoutes.js'
import {alunoRoutes} from './routes/alunoRoutes.js'

const app = express();

app.use(express.json());

app.use('/livros', livroRoutes)
app.use('/alunos', alunoRoutes)

// INICIAR SERVIDOR
async function iniciar() {
    try {
        await sequelize.sync();

        app.listen(3000, () => {
            console.log('Servidor rodando na porta http://localhost:3000');
        });

    } catch (error) {
        console.error('Erro ao iniciar o servidor:', error.message);
    }
}


iniciar();
