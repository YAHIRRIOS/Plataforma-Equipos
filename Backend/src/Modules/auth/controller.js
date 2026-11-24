import {generateToken} from '../../auth/authService.js'
import config from '../../config.js'

export class AuthController {
    constructor(userService) {
        this.userService = userService
    }

        login = async (req,res) => {
        try{
            const { email, password} = req.body
            const user = await this.userService.loginUser(email, password);
            const token = generateToken(user)

            res.cookie('token', token,{
                httpOnly: true,
                secure: config.env.node_env === 'production',
                sameSite: 'strict',
                maxAge: 15*60*1000,
            });

            res.status(200).json({
                message: 'Usuario Logeado',
                user:{ 
                    id: user._id,
                    name: user.name,
                    email: user.email
                } 
            })

        }catch(error){
            res.status(400).json({error: error.message});
        }
    }
        logout = (req,res) =>{
        res.clearCookie('token')
        res.json({message: 'Sesion cerrada'})
    }

}