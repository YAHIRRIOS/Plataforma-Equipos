import { repositories as repoClases, models } from "../DB/index.js";
import { ClassService } from "../Services/classService.js";
import { ClassController } from "../Modules/class/controller.js";
import { MulterProvider } from '../Storage/multerProvider.js'

const classRepository = new repoClases.classRepo(models.classModel)
const classService = new ClassService(classRepository)

//Configuracion del StorageProvider
const storageProvider = new MulterProvider()
export const classController = new ClassController(classService, storageProvider)
