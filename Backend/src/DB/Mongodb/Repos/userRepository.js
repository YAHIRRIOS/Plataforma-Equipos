
export class UserRepository {
    constructor(userModel) {
        this.userModel = userModel
    }
    create = async (userData) => {
        return await this.userModel.create(userData)
    }

    findByEmail = async (email) => {
        return await this.userModel.findOne({email})
    }

    findByResetCode = async (code) => {
        return this.userModel.findOne({ resetCode: code })
    }


    updateInfo = async(userId,name, email)=>{
        await this.UserModel.findByIdAndUpdate(
            userId,
            {name},
            {email}
        )
    }
    findById = async(userId) =>{
        return await this.userModel.findById(userId)
    }

}

