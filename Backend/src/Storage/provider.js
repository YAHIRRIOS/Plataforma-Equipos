import { MulterProvider } from './multerProvider'
import config from "../config.js";

export const getStoreProvider = () => {
    switch (config.storeProvider.provider) {
        case 'multer':
            return new MulterProvider()
        default:
            throw new Error('No se encontro el proveedor');

    }

}
