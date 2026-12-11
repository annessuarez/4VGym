const express = require('express');
const fs = require('fs');
const path = require('path');

const router = express.Router();
const monitorsPath = path.join(__dirname, '../mock-data/monitors.json');
const activitiesPath = path.join(__dirname, '../mock-data/activities.json');
const activityTypesPath = path.join(__dirname, '../mock-data/activity-types.json');

function leerJson(filePath) {
    const contenido = fs.readFileSync(filePath, 'utf-8');
    return JSON.parse(contenido);
}

function guardarActividades(actividades) {
    fs.writeFileSync(activitiesPath, JSON.stringify(actividades, null, 2), 'utf-8');
}

function construirActividadCompleta(actividadRaw, tipos, monitores) {
    const tipo = tipos.find((t) => t.id === actividadRaw.activity_type_id) || null;
    const listaMonitores = (actividadRaw.monitors_id || [])
        .map((id) => monitores.find((m) => m.id === id))
        .filter((m) => m != null);

    return {
        id: actividadRaw.id,
        activity_type: tipo,
        monitors: listaMonitores,
        date_start: actividadRaw.date_start,
        date_end: actividadRaw.date_end,
    };
}

// Convierte dd-MM-yyyy (OpenAPI) o yyyy-MM-dd a yyyy-MM-dd
function normalizarFechaFiltro(fechaParam) {
    if (!fechaParam || typeof fechaParam !== 'string') {
        return null;
    }

    const partesDDMMYYYY = /^(\d{2})-(\d{2})-(\d{4})$/.exec(fechaParam.trim());
    if (partesDDMMYYYY) {
        return `${partesDDMMYYYY[3]}-${partesDDMMYYYY[2]}-${partesDDMMYYYY[1]}`;
    }

    const partesISO = /^(\d{4})-(\d{2})-(\d{2})$/.exec(fechaParam.trim());
    if (partesISO) {
        return fechaParam.trim();
    }

    return null;
}

function validarActividad(body, tipos, monitores) {
    const tipoId = Number(body.activity_type_id);
    const tipo = tipos.find((t) => t.id === tipoId);

    if (!tipo) {
        return { code: 31, description: 'El tipo de actividad indicado no existe' };
    }

    if (!Array.isArray(body.monitors_id) || body.monitors_id.length === 0) {
        return { code: 32, description: 'Debe indicar al menos un monitor' };
    }

    const monitorIds = body.monitors_id.map((id) => Number(id));
    const idsUnicos = new Set(monitorIds);

    if (idsUnicos.size !== monitorIds.length) {
        return { code: 33, description: 'No se puede asignar el mismo monitor dos veces' };
    }

    if (monitorIds.length !== tipo['number-monitors']) {
        return {
        code: 34,
        description: `La actividad ${tipo.name} requiere exactamente ${tipo['number-monitors']} monitor(es)`,
        };
    }

    for (const id of monitorIds) {
        if (!monitores.some((m) => m.id === id)) {
        return { code: 35, description: `El monitor con id ${id} no existe` };
        }
    }

    if (!body.date_start || !body.date_end) {
        return { code: 36, description: 'Las fechas date_start y date_end son obligatorias' };
    }

    return null;
}

// GET /activities (admite ?date=dd-MM-yyyy)
router.get('/', (req, res) => {
    try {
        const actividadesRaw = leerJson(activitiesPath);
        const tipos = leerJson(activityTypesPath);
        const monitores = leerJson(monitorsPath);

        let filtradas = actividadesRaw;
        if (req.query.date) {
        const fechaISO = normalizarFechaFiltro(req.query.date);
        if (!fechaISO) {
            return res.status(400).json({
            code: 30,
            description: 'Formato de fecha inválido. Use dd-MM-yyyy',
            });
        }
        filtradas = actividadesRaw.filter(
            (act) => typeof act.date_start === 'string' && act.date_start.startsWith(fechaISO)
        );
        }

        const resultado = filtradas.map((act) => construirActividadCompleta(act, tipos, monitores));
        return res.status(200).json(resultado);
    } catch (error) {
        return res.status(400).json({
        code: 30,
        description: 'Error al obtener las actividades',
        });
    }
});

// POST /activities
router.post('/', (req, res) => {
    const actividadesRaw = leerJson(activitiesPath);
    const tipos = leerJson(activityTypesPath);
    const monitores = leerJson(monitorsPath);

    const errorValidacion = validarActividad(req.body, tipos, monitores);
    if (errorValidacion) {
        return res.status(400).json(errorValidacion);
    }

    let nuevoId = 1;
    for (const act of actividadesRaw) {
        if (act.id >= nuevoId) {
        nuevoId = act.id + 1;
        }
    }

    const nuevaActividadRaw = {
        id: nuevoId,
        activity_type_id: Number(req.body.activity_type_id),
        monitors_id: req.body.monitors_id.map((id) => Number(id)),
        date_start: req.body.date_start,
        date_end: req.body.date_end,
    };

    actividadesRaw.push(nuevaActividadRaw);
    guardarActividades(actividadesRaw);

    const actividadCompleta = construirActividadCompleta(nuevaActividadRaw, tipos, monitores);
    return res.status(200).json(actividadCompleta);
});

// PUT /activities/:activityId
router.put('/:activityId', (req, res) => {
    const activityId = Number(req.params.activityId);
    const actividadesRaw = leerJson(activitiesPath);
    const indice = actividadesRaw.findIndex((act) => act.id === activityId);

    if (indice === -1) {
        return res.status(404).json({
        code: 404,
        description: 'Activity not found',
        });
    }

    const tipos = leerJson(activityTypesPath);
    const monitores = leerJson(monitorsPath);

    const errorValidacion = validarActividad(req.body, tipos, monitores);
    if (errorValidacion) {
        return res.status(400).json(errorValidacion);
    }

    const actividadActualizadaRaw = {
        id: activityId,
        activity_type_id: Number(req.body.activity_type_id),
        monitors_id: req.body.monitors_id.map((id) => Number(id)),
        date_start: req.body.date_start,
        date_end: req.body.date_end,
  };

    actividadesRaw[indice] = actividadActualizadaRaw;
    guardarActividades(actividadesRaw);

    const actividadCompleta = construirActividadCompleta(actividadActualizadaRaw, tipos, monitores);
    return res.status(200).json(actividadCompleta);
});

// DELETE /activities/:activityId
router.delete('/:activityId', (req, res) => {
    const activityId = Number(req.params.activityId);
    const actividadesRaw = leerJson(activitiesPath);
    const indice = actividadesRaw.findIndex((act) => act.id === activityId);

    if (indice === -1) {
        return res.status(404).json({
        code: 404,
        description: 'Activity not found',
        });
    }

    actividadesRaw.splice(indice, 1);
    guardarActividades(actividadesRaw);

    return res.status(200).json({ message: 'Activity deleted' });
});

module.exports = router;