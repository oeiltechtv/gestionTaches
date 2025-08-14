const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const cors = require("cors");

const authRoutes = require("./routes/authRoutes");
const tacheRoutes = require("./routes/tacheRoutes");
const utilisateursRoutes = require("./routes/utilisateur");


dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/taches", tacheRoutes);
app.use("/api/utilisateurs", utilisateursRoutes);



// Connexion MongoDB
mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => {
    console.log("✅ Connecté à MongoDB Atlas");
    app.listen(process.env.PORT, () => {
      console.log(`🚀 Serveur lancé sur le port ${process.env.PORT}`);
    });
  })
  .catch((err) => console.error("❌ Erreur MongoDB :", err));


  /// ajouter une taches http://localhost:5000/api/taches
  /// connecter un user http://localhost:5000/api/auth/login
  // creer un user http://localhost:5000/api/auth/register


  //filtrage par priorité
  // http://localhost:5000/api/taches?priorite=haute

  //filtrage par status
  //http://localhost:5000/api/taches?statut=en%20cours

  //pagination
  //GET http://localhost:5000/api/taches?page=1&limit=2

  //filtre plus pagination
  //GET http://localhost:5000/api/taches?priorite=haute&statut=en%20cours&page=1&limit=2

