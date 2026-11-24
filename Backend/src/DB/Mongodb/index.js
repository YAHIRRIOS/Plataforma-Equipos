import {connectMongoDb} from './connection.js';
//Repositorios
import { UserRepository } from './Repos/userRepository.js';
import { ClassRepository } from './Repos/classRepository.js';
import { PasswordResetRateLimitRepository } from './Repos/PasswordResetRateLimit.js';
//Modelos
import User from './Models/userModel.js';
import  Class  from './Models/classModel.js';
import PasswordResetRateLimit from './Models/passwordResetRateLimitSchema.js';

export const repositories = {
  userRepo: UserRepository,
  classRepo: ClassRepository,
  passwordResetRateLimitRepo: PasswordResetRateLimitRepository
};

export const models = {
  userModel: User,
  classModel: Class,
  passwordResetRateLimitModel: PasswordResetRateLimit
}
export default {
  db: connectMongoDb,
  repositories,
  models
};
