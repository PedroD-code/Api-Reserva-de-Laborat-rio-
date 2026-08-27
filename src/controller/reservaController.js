const Reserva = require('../models/reserva')
const axios = require("axios")

exports.listar = async (req,res) => {
    try{
    const reservas = await Reserva.findAll()
    res.status(200).json(reservas)
}catch(error){
    console.log(error)
    return res.status(500).json({error: "erro ao buscar a reserva"})
} };

exports.reservar = async (req,res) => {
    try{
        const reservas = await Reserva.create(req.body)

        return res.status(201).json(reserva);
    } catch {
        console.log(error);

        return res.status(500),json({
            error: ""
        });
    }
};

exports.buscar = async (req,res) => {
    try{
        const reservasID = Number(req.params.id)

        const reserva = await Reserva.findByPk(reservasID)

        if(!reserva){
            return res.status(404).json({message:"reserva não encontrada"})
        }
        return res.status(200).json(reserva)
    } catch(error){
        console.log(error)

        return res.status(500).json({error: "Erro ao buscar a reserva"})
    }
    
};

exports.deletar = async (req, res) => {
    try{
        const reservasID = Number(req.params.id)

        const reserva = await Reserva.findByPk(reservasID)

        if(!reserva){
            return res.status(404).json({message:"Reserva não encontrada"})
        }

        await reserva.destroy();

        return res.status(200).json({message:"Reserva excluida"}) 
    } catch (error){
        console.log(error)
        return res.status(500).json({message: "Erro na exclusão"})
    }
};


async function atualizarReserva(req,res,params) {
    try{
        const reservaID = Number(req.params.id)
        
        const reserva = await Reserva.findByPk(reservaID)

        if(!reserva){
            return res.status(404).json({message:"reserva não encontrada"})
        }

        await reserva.update(req.body)

        return res.status(200).json(reserva)
    }catch(error){
        console.log(error)

        return res.status(500).json({error: "Erro ao buscar a reserva"})
    }
        
}

module.exports = {
    listarReservas,
    reservarLab,
    deletarReserva,
    buscarReserva,
    atualizarReserva
}