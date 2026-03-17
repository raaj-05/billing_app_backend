import express from 'express'
import authController from './auth.controller.js'

const router = express.Router()

router.post('/registerUser', authController.registerUser)
router.post('/login', authController.loginUser)


export default router;