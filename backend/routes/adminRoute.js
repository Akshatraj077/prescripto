import express from 'express'
import { addDoctor, adminDashboard, allDoctors, appointmentsAdmin, cancelAppointmentAdmin, loginAdmin } from '../controllers/adminController.js'
import upload from '../middlewares/multer.js'
import authAdmin from '../middlewares/authAdmin.js'
import { changeAvailability } from '../controllers/doctorController.js'

const adminRouter = express.Router()

adminRouter.post('/LoginAd', loginAdmin)
adminRouter.post('/Add-Doctor', authAdmin, upload.single('image'), addDoctor)
adminRouter.post('/All-Doctor', authAdmin, allDoctors)
adminRouter.post('/Change-Docavail', authAdmin, changeAvailability)
adminRouter.get('/AppointmentsAd', authAdmin, appointmentsAdmin)
adminRouter.post('/CancelAppointmentAd', authAdmin, cancelAppointmentAdmin)
adminRouter.get('/DashboardAd', authAdmin, adminDashboard)

export default adminRouter