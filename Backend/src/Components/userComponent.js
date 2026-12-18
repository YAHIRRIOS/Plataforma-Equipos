import { repositories as repoClases, models } from '../DB/index.js';
import { UserService } from '../Services/userService.js'
import { UserController } from '../Modules/Users/controller.js'

export const userRepository = new repoClases.userRepo(models.userModel);
const passwordResetRateLimit = new repoClases.passwordResetRateLimitRepo(models.passwordResetRateLimitModel)
const userService = new UserService(userRepository, passwordResetRateLimit);
export const userController = new UserController(userService)



