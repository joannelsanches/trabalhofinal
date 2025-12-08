// ListarRoutes.js

import express from 'express';
// Importa os modelos Tipquarto e Servico para acesso ao banco de dados
import Tipquarto from '../models/Tipquarto.js';
import Servico from '../models/Servico.js';

const router = express.Router();

/**
 * Rota pública para listar os Tipos de Quarto e Serviços do hotel.
 * URL: /lista
 * * Renderiza a view 'lista.ejs' que é a página de visualização para usuários.
 */
router.get('/lista', async (req, res) => {
    try {
        // 1. Busca todos os Tipos de Quarto cadastrados
        // O Tipquarto já tem um 'getter' que transforma a imagem (Buffer) em base64.
        const TiposDeQuarto = await Tipquarto.find({});
        
        // 2. Busca todos os Serviços oferecidos
        const Servicos = await Servico.find({}); 

        // 3. Renderiza a view 'lista.ejs' (página pública), 
        // passando as listas de tipos de quarto e serviços.
        res.render('lista', {
            TiposDeQuarto: TiposDeQuarto,
            Servicos: Servicos
        });
        
    } catch (error) {
        console.error("Erro ao carregar dados da lista pública:", error);
        // Resposta de erro para o usuário final
        res.status(500).send("Não foi possível carregar as informações do hotel. Tente novamente mais tarde.");
    }
});

export default router;
