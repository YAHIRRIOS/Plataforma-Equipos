import { repositories as repoClases, models } from '../DB/index.js';
import { AuthService } from '../Services/authService.js'
import { AuthController } from '../Modules/auth/controller.js'

const authRepository = new repoClases.userRepo(models.userModel);
const authService = new AuthService(authRepository);
export const authController = new AuthController(authService)



