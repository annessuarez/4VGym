const express = require('express');
const fs = require('fs');
const path = require('path');

const router = express.Router();
const dataPath = path.join(__dirname, '../mock-data/activity-types.json');

function leerTiposActividad() {
  const contenido = fs.readFileSync(dataPath, 'utf-8');
  return JSON.parse(contenido);
}

router.get('/', (req, res) => {
  try {
    const tipos = leerTiposActividad();
    res.status(200).json(tipos);
  } catch (error) {
    res.status(400).json({
      code: 10,
      description: 'Error al leer los tipos de actividad',
    });
  }
});

module.exports = router;