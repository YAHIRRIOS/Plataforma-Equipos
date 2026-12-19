import { generateRandomCode } from '../utils/generateCodeClass.js'

export class ClassService {
    constructor(classRepository, userRespository) {
        this.classRepository = classRepository
        this.userRespository = userRespository
    }

    async create(data, ownerId) {
        const { name } = data
        const nameExists = await this.classRepository.findByName(name, ownerId)
        if (!data.name) {
            throw new Error('El nombre es obligatorio')
        }
        if (nameExists) { throw new Error('El nombre de la clase ya existe') }
        let code;
        let codeExists
        do {
            code = generateRandomCode();
            codeExists = await this.classRepository.findByCode(code)
        } while (codeExists)

        return await this.classRepository.create({ ...data, owner: ownerId, code })
    }
    async getClasses(userId) {
        if (!userId) throw new Error('Se requiere el id del usuario')
        return await this.classRepository.findUserClasses(userId)
    }
    async joinByCode(code, studentId) {

        if (!code || typeof code !== 'string' || !code.trim()) {

            throw new Error('Se requiere un código de la clase valido')
        }
        if (!studentId) throw new Error('Se requiere un estudiante')

        const classroom = await this.classRepository.findByCode(code.trim())
        if (!classroom) throw new Error('La clase con el codigo proporcionado no existe')

        const user = await this.userRespository.findById(studentId)
        if (!user) throw new Error('El usuario que se quiere agregar no existe')

        if (classroom.owner.toString() === studentId.toString()) {
            throw new Error('Eres el propietario de esta clase')
        }


        await this.classRepository.addStudentToClass(classroom._id, studentId)

        await classroom.save();
    }
}