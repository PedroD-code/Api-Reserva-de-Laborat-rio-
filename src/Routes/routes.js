const express = require('express');

const router = express.Router();

const controller = require('../controller/reservaController');

router.get("/reserva", controller.listar);

router.post("/reserva", controller.reservar);

router.get("/reserva/:id", controller.buscar);

router.delete("/reserva/:id", controller.deletar);

router.put("/reserva/:id", controller.atualizarReserva);

module.exports = router;