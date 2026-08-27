const Reserva = require('../models/reserva')
const axios = require("axios")

exports.listar = async (req,res) => {
    try{
    const reservas = await Reserva.findAll()
    res.status(200).json(reservas)
}catch(error){
    console.log(error)
    return res.status(500).json({error: "erro ao buscar a reserva"})
} }
