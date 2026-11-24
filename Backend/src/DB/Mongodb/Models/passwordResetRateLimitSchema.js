import mongoose from 'mongoose'
import { Schema } from 'mongoose'

const passwordResetRateLimitSchema = new Schema({
    ip: {
        type: String,
        required: true,
        unique: true
    },

    attempts: {
        type: Number,
        default: 0
    },

    windowStartedAt: {
        type: Date,
        default: Date.now
    }
})

const PasswordResetRateLimit = mongoose.model(
    'PasswordResetRateLimit',
    passwordResetRateLimitSchema
)

export default PasswordResetRateLimit