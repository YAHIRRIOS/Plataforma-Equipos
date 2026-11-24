import { IStorageProvider } from './IStorageProvider.js'


export class MulterProvider extends IStorageProvider {
    async upload(file) {
        if (!file) throw new Error('No hay ningun archivp')
       return {
            url: `/uploads/img/${file.filename}`,
            filename: file.filename,
            path: file.path,
            size: file.size,
            mimetype: file.mimetype,
            provider: 'multer'
        }
     
    }
       
}