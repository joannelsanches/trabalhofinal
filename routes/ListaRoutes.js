import express from 'express';
const router = express.Router();
import Quarto from '../models/Quarto.js';
import Servico from '../models/Servico.js';

router.get('views/lista', async (req, res) => {

    const quartos = await Quarto.find({}).populate("tipquarto");
    const servicos = await Servico.find({});

    res.render("views/lista", {
        quartos: quartos,
        servicos: servicos
    });
});

export default router;
