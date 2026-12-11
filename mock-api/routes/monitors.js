const express = require('express');
const fs = require('fs');
const path = require('path');

const router = express.Router();
const monitorsPath = path.join(__dirname, '../mock-data/monitors.json');
const activitiesPath = path.join(__dirname, '../mock-data/activities.json');

function leerMonitores(){
    const contenido = fs.readFileSync(monitorsPath, 'utf-8');
    return JSON.parse(contenido);
}

function guardarMonitores(monitores) {
    fs.writeFileSync(monitorsPath, JSON.stringify(monitores, null, 2), 'utf-8');
}

function leerActividades() {
    const contenido = fs.readFileSync(activitiesPath, 'utf-8');
    return JSON.parse(contenido);
}

function validarMonitor(body) {
    if (!body.name || typeof body.name !== 'string' || body.name.trim() === '') {
        return { code: 21, description: 'The name is mandatory' };
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!body.email || typeof body.email !== 'string' || !emailRegex.test(body.email.trim())) {
        return { code: 22, description: 'A valid email is mandatory' };
    }

    const phoneRegex = /^[6789][0-9]{8}$/;
    if (!body.phone || typeof body.phone !== 'string' || !phoneRegex.test(body.phone.trim())) {
        return { code: 23, description: 'El teléfono debe tener 9 dígitos y empezar por 6, 7, 8 o 9' };
    }

    return null;
}

router.get('/', (req, res) => {
    try {
        const monitores = leerMonitores();
        res.status(200).json(monitores);
    } catch (error) {
        res.status(400).json({
        code: 20,
        description: 'Error al obtener los monitores',
        });
    }
});

router.post('/', (req, res) => {
    const errorValidacion = validarMonitor(req.body);
    if (errorValidacion) {
        return res.status(400).json(errorValidacion);
    }

    const monitores = leerMonitores();

    const telefonoExiste = monitores.some((m) => m.phone === req.body.phone.trim());
    if (telefonoExiste) {
        return res.status(400).json({ code: 25, description: 'Ya existe un monitor con ese teléfono' });
    }

    let nuevoId = 1;
    for (const m of monitores) {
        if (m.id >= nuevoId) {
        nuevoId = m.id + 1;
        }
    }

    const nuevoMonitor = {
        id: nuevoId,
        name: req.body.name.trim(),
        email: req.body.email.trim(),
        phone: req.body.phone.trim(),
        photo: typeof req.body.photo === 'string' ? req.body.photo.trim() : '',
    };

    monitores.push(nuevoMonitor);
    guardarMonitores(monitores);

    return res.status(200).json(nuevoMonitor);
});

router.put('/:monitorId', (req, res) => {
    const monitorId = Number(req.params.monitorId);
    const monitores = leerMonitores();
    const indice = monitores.findIndex((m) => m.id === monitorId);

    if (indice === -1) {
        return res.status(404).json({
        code: 404,
        description: 'Monitor not found',
        });
    }

    const errorValidacion = validarMonitor(req.body);
    if (errorValidacion) {
        return res.status(400).json(errorValidacion);
    }

    const telefonoExiste = monitores.some((m) => m.phone === req.body.phone.trim() && m.id !== monitorId);
    if (telefonoExiste) {
        return res.status(400).json({ code: 25, description: 'Ya existe un monitor con ese teléfono' });
    }

    const monitorActualizado = {
        id: monitorId,
        name: req.body.name.trim(),
        email: req.body.email.trim(),
        phone: req.body.phone.trim(),
        photo: typeof req.body.photo === 'string' ? req.body.photo.trim() : '',
    };

    monitores[indice] = monitorActualizado;
    guardarMonitores(monitores);

    return res.status(200).json(monitorActualizado);
});

router.delete('/:monitorId', (req, res) => {
    const monitorId = Number(req.params.monitorId);
    const monitores = leerMonitores();
    const indice = monitores.findIndex((m) => m.id === monitorId);

    if (indice === -1) {
        return res.status(404).json({
        code: 404,
        description: 'Monitor not found',
        });
    }

    const actividades = leerActividades();
    const tieneActividades = actividades.some(
        (act) => Array.isArray(act.monitors_id) && act.monitors_id.includes(monitorId)
    );

    if (tieneActividades) {
        return res.status(400).json({
        code: 24,
        description: 'No se puede borrar este monitor porque tiene actividades asignadas.',
        });
    }

    monitores.splice(indice, 1);
    guardarMonitores(monitores);

    return res.status(200).json({ message: 'Monitor deleted' });
});

module.exports = router;