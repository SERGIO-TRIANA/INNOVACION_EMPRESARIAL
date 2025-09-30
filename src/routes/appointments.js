const express = require('express');
const router = express.Router();
const AppointmentsController = require('../controllers/appointmentsController');

const appointmentsController = new AppointmentsController();

router.post('/appointments', appointmentsController.createAppointment);
router.get('/appointments', appointmentsController.getAppointments);
router.delete('/appointments/:id', appointmentsController.deleteAppointment);

module.exports = router;