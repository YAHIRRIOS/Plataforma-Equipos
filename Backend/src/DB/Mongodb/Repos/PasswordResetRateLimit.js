import mongoose from 'mongoose'
import PasswordResetRateLimit from '../Models/passwordResetRateLimitSchema.js'

export class PasswordResetRateLimitRepository {

    findByIp = async (ip) => {
        return await PasswordResetRateLimit.findOne({ ip })
    }

    create = async (data) => {
        return await PasswordResetRateLimit.create(data)
    }

    save = async (rateLimit) => {
        return await rateLimit.save()
    }

    incrementIfAllowed = async (ip, maxAttempts) => {

        return await PasswordResetRateLimit.findOneAndUpdate(
            {
                ip,
                attempts: mongoose.trusted({ $lt: maxAttempts })
            },
            {
                $inc: {
                    attempts: 1
                }
            },
            {
                new: true
            }
        )
    }
}
