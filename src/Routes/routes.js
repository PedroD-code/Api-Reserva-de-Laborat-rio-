const express = require('express');
const router = express.Router();
const controller = require('../controllers/reservaController');

router.get("/reserva",controller.listarLab)
router.post("/reserva",constroller.reservarLab)
router.get("/reserva",controller.buscarReserva)
router.delete("/reserva",controller.apagarReserva)
router.put("reserva",controller.atualizarReserva)

module.exports = router

