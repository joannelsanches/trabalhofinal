import express from 'express';
import Quarto from '../models/Quarto.js';
import Servico from '../models/Servico.js';

const router = express.Router();

router.get('/acomodacoes', async (req, res) => {

    const quartos = await Quarto.find({}).populate("tipquarto");
    const servicos = await Servico.find({});

    res.render("site/acomodacoes", {
        quartos: quartos,
        servicos: servicos
    });
});

export default router;
