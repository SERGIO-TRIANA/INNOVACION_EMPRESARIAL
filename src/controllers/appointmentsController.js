class AppointmentsController {
    constructor(appointmentModel) {
        this.appointmentModel = appointmentModel;
    }

    async createAppointment(req, res) {
        try {
            const appointmentData = req.body;
            const newAppointment = await this.appointmentModel.create(appointmentData);
            res.status(201).json(newAppointment);
        } catch (error) {
            res.status(500).json({ message: 'Error creating appointment', error });
        }
    }

    async getAppointments(req, res) {
        try {
            const appointments = await this.appointmentModel.findAll();
            res.status(200).json(appointments);
        } catch (error) {
            res.status(500).json({ message: 'Error retrieving appointments', error });
        }
    }

    async deleteAppointment(req, res) {
        try {
            const { id } = req.params;
            await this.appointmentModel.delete(id);
            res.status(204).send();
        } catch (error) {
            res.status(500).json({ message: 'Error deleting appointment', error });
        }
    }
}

export default AppointmentsController;