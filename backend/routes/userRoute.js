import express from 'express'
import { bookAppointment, cancelAppointment, getProfile, listAppointment, loginUser, paymentRazorpay, registerUser, updateProfile, verifyRazorpay } from '../controllers/userController.js'
import authUser from '../middlewares/authUser.js'
import upload from '../middlewares/multer.js'

const userRouter = express.Router()

userRouter.post('/Registeru', registerUser)
userRouter.post('/Loginu', loginUser)
userRouter.get('/GetProfile', authUser, getProfile)
userRouter.post('/UpdateProfile',authUser, upload.single('image'), updateProfile)
userRouter.post('/BookAppointment', authUser, bookAppointment)
userRouter.get('/ListAppointment', authUser, listAppointment)
userRouter.post('/CancelAppointment', authUser, cancelAppointment)
userRouter.post('/PaymentRazorpay', authUser, paymentRazorpay)
userRouter.post('/VerifyRzp', authUser, verifyRazorpay)

export default userRouter