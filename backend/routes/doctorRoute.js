import express from 'express'
import { AppointmentCancel, AppointmentComplete, AppointmentsDoc, DocDashboard, docProfile, listAllDoctors, loginDoc, updateDocProfile } from '../controllers/doctorController.js'
import authDoctor from '../middlewares/authDoctor.js'

const doctorRouter = express.Router()

doctorRouter.get('/List', listAllDoctors)
doctorRouter.post('/LoginDoc', loginDoc)
doctorRouter.get('/DocAppointment', authDoctor, AppointmentsDoc)
doctorRouter.post('/CompleteAppointment', authDoctor, AppointmentComplete)
doctorRouter.post('/CancelAppointment', authDoctor, AppointmentCancel)
doctorRouter.get('/DashboardDoc', authDoctor, DocDashboard)
doctorRouter.get('/DocProfile', authDoctor, docProfile)
doctorRouter.post('/UpdateDoc', authDoctor, updateDocProfile)

export default doctorRouter