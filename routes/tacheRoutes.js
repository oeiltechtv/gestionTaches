const express = require("express");
const router = express.Router();
const Tache = require("../models/Tache");
const Utilisateur = require("../models/Utilisateur");

// --- ROUTES TÂCHES ---
router.post("/", async (req, res) => {
  try {
    const { titre, description, priorite, statut, responsable } = req.body;
    if (!titre || !responsable) {
      return res.status(400).json({ message: "Le titre et le responsable sont obligatoires." });
    }

    const utilisateurExiste = await Utilisateur.findById(responsable);
    if (!utilisateurExiste) {
      return res.status(404).json({ message: "Responsable introuvable." });
    }

    const tache = new Tache({ titre, description, priorite, statut, responsable });
    await tache.save();
    res.status(201).json(tache);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

router.get("/", async (req, res) => {
  try {
    const { priorite, statut, page = 1, limit = 5 } = req.query;
    const filtre = {};
    if (priorite) filtre.priorite = priorite;
    if (statut) filtre.statut = statut;

    const taches = await Tache.find(filtre)
      .populate("responsable", "nom email role")
      .skip((page - 1) * limit)
      .limit(Number(limit));

    const total = await Tache.countDocuments(filtre);

    res.json({ total, page: Number(page), limit: Number(limit), taches });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.patch("/:id", async (req, res) => {
  try {
    const tache = await Tache.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!tache) return res.status(404).json({ message: "Tâche introuvable." });
    res.json(tache);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const tache = await Tache.findByIdAndDelete(req.params.id);
    if (!tache) return res.status(404).json({ message: "Tâche introuvable." });
    res.json({ message: "Tâche supprimée avec succès." });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// // --- ROUTES UTILISATEURS ---
// // Supprimer un utilisateur par ID (ajout)
// router.delete("/utilisateur/:id", async (req, res) => {
//   try {
//     const utilisateur = await Utilisateur.findById(req.params.id);
//     if (!utilisateur) {
//       return res.status(404).json({ message: "Utilisateur introuvable." });
//     }

//     // Optionnel : enlever l'utilisateur comme responsable sur ses tâches
//     await Tache.updateMany({ responsable: utilisateur._id }, { $unset: { responsable: "" } });

//     await utilisateur.deleteOne();
//     res.json({ message: "Utilisateur supprimé avec succès." });
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// });

module.exports = router;
