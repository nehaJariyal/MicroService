const userSchema = require('../models/userSchema.js');
const nodemailer = require('nodemailer');
const logger = require('../models/logger.js');
const client = require('../models/client.js')
const jwt = require('jsonwebtoken');

const secretKeyStore = new Map();

const transporter = nodemailer.createTransport({
    service: process.env.SMTP_NAME,
    host: process.env.SMTP_HOST,
    port: process.env.SMTP_PORT,
    secure: false,
    auth: {
        user: process.env.FROM_MAIL,
        pass: process.env.SMTP_KEY
    }
});
module.exports = {

    signUp: async (req, res) => {
        try {
            const { name, email, password, contactNumber } = req.body
            const user = await userSchema.create({
                name,
                email,
                password,
                contactNumber
            })
            logger.info("Add Data Successfully" )
            return res.status(200).json({ Add_Data: " Successfully" });

        } catch (error) {
            res.status(400).json({ error });
            logger.error(error,"signup error")

        }
    },
    logIn: async (req, res) => {
        try {
            const email = req.body.email
            const password = req.body.password
            const user = await userSchema.findOne({ email: email, password: password });
            if (user) {
                const result = password === user.password;

                let token = jwt.sign({ email: email }, process.env.TOKEN_KEY, { expiresIn: "3h" })
                  await client.set('token:1', token)
                  user.token = token
                   

                if (result) {
                    res.status(200).send(user);
                    logger.info(user)

                } else {
                    res.status(400).json({ error: "password doesn't match" });
            logger.error(error,"password doesn't match")

                }
            }
            else {
                res.status(400).json({ error: "User doesn't exist" });
            logger.error(error,"User doesn't exist")

            }
        } catch (error) {
            res.status(400).json({ error });
            logger.error(error,"login error")
        }
    },
    forgotPassword: async (req, res) => {
        try {
            const { email } = req.body;
            const secretKey = jwt.sign({ email: email }, process.env.SECRET_KEY, { expiresIn: '1h' });
            secretKeyStore.set(email, secretKey);
            const resetLink = `http://localhost:9192/resetPassword?token=${secretKey}`;
            transporter.sendMail({
                from: process.env.FROM_MAIL,
                to: email,
                subject: 'Password Reset',
                text: `Click on the following link to reset your password: ${resetLink} `,
            },

                (err, info) => {
                    if (err) {
                        logger.error('Error sending email:', err);
                        res.status(500).json({ error: 'Internal Server Error' });
                    } else {
                        res.status(200).json({ message: 'Password reset link sent successfully' });
                        logger.info('Password reset link sent successfully' )
                    }
                })

        } catch (error) {
            res.status(400).json({ error });

        }
    },
    resetPassword: async (req, res) => {
        try {
            const { email, token, newPassword } = req.body;
            const storedSecretKey = secretKeyStore.get(email);
    
            if (token !== storedSecretKey) {
                logger.error('Invalid or expired token')
                res.status(401).json({ error: 'Invalid or expired token' });
                return;
            }
    
            const updatedUser = await userSchema.findOneAndUpdate(
                { email:email},
                { $set: { password: newPassword } },
                { new: true }
            );
    
            if (!updatedUser) {
                logger.error('User not found')
                res.status(404).json({ error: 'User not found' });
                return;
            }
    
            secretKeyStore.delete(email);
            res.status(200).json({ message: 'Password reset successfully' });
            logger.info( 'Password reset successfully')
        } catch (error) {
            logger.error('Error in resetPassword:', error);
            res.status(500).json({ error: 'Internal Server Error' });
        }
    
    },
    healthChecker:  async (req, res) => {
        const healthcheck={
            uptime:process.uptime(),
            responsetime:process.hrtime(),
            message:'ok',
            timestamp:Date.now()
        }
        try{
            res.send(healthcheck)
            logger.info(healthcheck)

        }catch(error){
        healthcheck.message=error;
        res.status(503).send()
        }
        }
}   