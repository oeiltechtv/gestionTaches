// models/Tache.js
const mongoose = require("mongoose");

const TacheSchema = new mongoose.Schema({
  titre: { type: String, required: true },
  description: { type: String },
  priorite: { type: String, enum: ['basse', 'moyenne', 'haute'], default: 'moyenne' },
  statut: { type: String, enum: ['en cours', 'terminee'], default: 'en cours' },
  responsable: { type: mongoose.Schema.Types.ObjectId, ref: 'Utilisateur', required: true }
}, { timestamps: true });

module.exports = mongoose.model("Tache", TacheSchema);
