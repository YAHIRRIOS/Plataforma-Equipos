import nodemailer from 'nodemailer'
import config from '../config.js'

 export const transporter = nodemailer.createTransport({
    service:'gmail',
    auth: {
        user: config.transporter.user,
        pass: config.transporter.pass
    },
    tls: {
        rejectUnauthorized: false
    }
});

transporter.verify((error, succsess) => {
    if(error) console.log('error al conectar con el servirdor de envio de correos', error)
    else console.log('Servidor listo para enviar correos')

});

export default transporter;