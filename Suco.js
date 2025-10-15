const mongoose = require('mongoose');
const SucoSchema = new mongoose.Schema({
    tipo: {type: String, required: true},
    preco: {type: Number, required: true},
    status: {type: String, required: true},
    quantidade: {type: Number, required: true}
});
module.exports = mongoose.model('Suco', SucoSchema);
const limao = new mongoose.model('Suco', SucoSchema)({
  tipo: 'Limão', preco: 2.00, status: 'Disponível', quantidade: 10
});
const laranja = new mongoose.model('Suco', SucoSchema)({
  tipo: 'Laranja', preco: 2.00, status: 'Disponível', quantidade: 10
});
const morango = new mongoose.model('Suco', SucoSchema)({
  tipo: 'Morango', preco: 4.00, status: 'Disponível', quantidade: 10
});
limao.save();
laranja.save();
morango.save();