
 export default class GeralController {
 
    constructor() {
        this.home = async (req, res) => {
          res.render('index')
        };

        this.teste = async (req, res) => {
          const resultado = "teste";
          res.render('index2',{teste: resultado});
        };

        this.formulario = async (req, res) => {
          res.render('index')
        };
        this.adm = async (req, res) => {
          res.render('admin')
        };
        this.reserva = async (req, res) => {
          res.render('reserva')
        };
        this.lista = async (req, res) => {
          res.render('lista')
        };
    }
 }

