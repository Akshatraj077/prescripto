import express from 'express'
import cors from 'cors'
import 'dotenv/config'
import connectDB from './config/mongodb.js'
import connectCloudinary from './config/cloudinary.js'
import adminRouter from './routes/adminRoute.js'
import doctorRouter from './routes/doctorRoute.js'
import userRouter from './routes/userRoute.js'

//app config
const app = express()
const port = process.env.PORT || 4000
connectDB()
connectCloudinary()

//middlewares
app.use(express.json())
app.use(cors())

//api endpoints
app.use('/Api/Admin', adminRouter)
app.use('/Api/Doctor', doctorRouter)
app.use('/Api/User', userRouter)

app.get('/' , (req, res) => {
    res.send('API working')
})

app.listen(port, () => {
    console.log('Server started at port: ', port);
})