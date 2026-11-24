import upload from '../../../config/multer.js'

export const uploadSingle = (fileName)=>{
    return upload.single(fileName)
}