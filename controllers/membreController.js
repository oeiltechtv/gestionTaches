// const Membre = require("../models/Membre");

// exports.creerMembre = async (req, res) => {
//   try {
//     const membre = new Membre(req.body);
//     await membre.save();
//     res.status(201).json(membre);
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// };

// exports.listerMembres = async (req, res) => {
//   try {
//     const membres = await Membre.find();
//     res.status(200).json(membres);
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// };

// exports.modifierMembre = async (req, res) => {
//   try {
//     const membre = await Membre.findByIdAndUpdate(req.params.id, req.body, { new: true });
//     res.status(200).json(membre);
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// };

// exports.supprimerMembre = async (req, res) => {
//   try {
//     await Membre.findByIdAndDelete(req.params.id);
//     res.status(200).json({ message: "Membre supprimé" });
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// };
