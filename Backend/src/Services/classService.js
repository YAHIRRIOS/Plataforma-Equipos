import { generateRandomCode } from '../utils/generateCodeClass.js'

export class ClassService {
    constructor(classRepository) {
        this.classRepository = classRepository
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
    async getClasses(owrnerId) {
        if (!owrnerId) throw new Error('Se requiere el id del usuario')
        return await this.classRepository.findByOwner(owrnerId)
    }
    async joinByCode(owner, code){
        
    }
}