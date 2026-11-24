import jwt from 'jsonwebtoken'
import config from '../config.js'

export const generateToken = (user) => {
    return jwt.sign({ id: user._id.toString(), name: user.name, email: user.email },
        config.jwt_secret.jwt,
        {
            expiresIn: '15m'
        }
    )
} 