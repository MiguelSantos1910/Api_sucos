const express = require('express');
const router = express.Router();
const Suco = require('../models/Suco');
const produto = [
  { tipo:"Laranja", preco: 2.00, status: "Disponível", quantidade: 10},
  { tipo:"Limão", preco: 2.00, status: "Disponível", quantidade: 10},
  { tipo:"Morango", preco: 4.00, status: "Disponível", quantidade: 10}
]

router.get('/', async (req, res) => {
  try {
    const sucos = await Suco.find();
    res.json(sucos || produto);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/', async (req, res) => {
  try {
    const novoSuco = new Suco(req.body);
    const sucoSalvo = await novoSuco.save();
    res.status(201).json(sucoSalvo);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const suco = await Suco.findById(req.params.id);
    if (!suco) return res.status(404).json({ error: 'Suco não encontrado' });
    res.json(suco);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.put('/:id', async (req, res) => {
  try{
    const sucoAtualizado = await Suco.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!sucoAtualizado)
      return res.status(404).json({ error: 'Suco não encontrado' });
    res.json(sucoAtualizado);
  }catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.delete('/:id', async (req, res) => {
  try{
    const sucoDeletado = await Suco.findByIdAndDelete(req.params.id);
    if (!sucoDeletado)
      return res.status(404).json({ error: 'Suco não encontrado' });
    res.json({ message: 'Suco deletado com sucesso' });
  }catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;