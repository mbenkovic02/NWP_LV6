const mongoose = require('mongoose');

const ProjectSchema = new mongoose.Schema({
  naziv: { type: String, required: true },
  opis: { type: String, required: true },
  cijena: { type: Number, required: true, min: 0 },
  obavljeniPoslovi: { type: String, required: true },
  datumPocetka: { type: Date, required: true },
  datumZavrsetka: { type: Date, required: true },

  // više članova tima – unosi se kroz formu
  clanoviTima: [{ type: String }],
}, { timestamps: true });

module.exports = mongoose.model('Project', ProjectSchema);
