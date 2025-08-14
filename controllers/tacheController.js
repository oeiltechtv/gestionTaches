// controllers/tacheController.js
const Tache = require("../models/Tache");
const Utilisateur = require("../models/Utilisateur");

// Créer une tâche
exports.creerTache = async (req, res) => {
  try {
    const { titre, description, priorite, statut, responsable } = req.body;

    // Vérification des champs obligatoires
    if (!titre || !responsable) {
      return res.status(400).json({ message: "Le titre et le responsable sont obligatoires." });
    }

    // Vérifier si le responsable existe
    const utilisateurExiste = await Utilisateur.findById(responsable);
    if (!utilisateurExiste) {
      return res.status(404).json({ message: "Responsable introuvable." });
    }

    const tache = new Tache({
      titre,
      description,
      priorite,
      statut,
      responsable
    });

    await tache.save();
    res.status(201).json(tache);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Lister toutes les tâches
exports.listerTaches = async (req, res) => {
  try {
    const taches = await Tache.find()
      .populate("responsable", "nom email role"); // On récupère les infos du responsable
    res.status(200).json(taches);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Modifier une tâche
exports.modifierTache = async (req, res) => {
  try {
    const tache = await Tache.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    ).populate("responsable", "nom email role");

    if (!tache) {
      return res.status(404).json({ message: "Tâche introuvable." });
    }

    res.status(200).json(tache);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Supprimer une tâche
exports.supprimerTache = async (req, res) => {
  try {
    const tache = await Tache.findByIdAndDelete(req.params.id);

    if (!tache) {
      return res.status(404).json({ message: "Tâche introuvable." });
    }

    res.status(200).json({ message: "Tâche supprimée." });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
