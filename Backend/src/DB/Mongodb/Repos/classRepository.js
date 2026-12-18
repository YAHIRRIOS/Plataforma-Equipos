export class ClassRepository {

    constructor(classModel) {
        this.classModel = classModel;
    }

    async create(classData) {
        return await this.classModel.create(classData);
    }

    async findByName(name, ownerId) {
        return await this.classModel.findOne({
            name,
            owner: ownerId
        });
    }

    async findByCode(code) {
        return await this.classModel.findOne({ code });
    }

    async findByOwner(ownerId) {
        return await this.classModel.find({ owner: ownerId }).populate('owner', 'name email')
    }


    async findUserClasses(userId) {
        return await this.classModel.find({
            $or: [
                { owner: userId },
                { students: userId }
            ]
        });
    }

    async addStudent(classId, studentId) {
        return await this.classModel.findByIdAndUpdate(
            classId,
            {
                $addToSet: {
                    students: studentId
                }
            },
            { new: true }
        );
    }

    async isStudent(classId, userId) {
        const classroom = await this.classModel.findOne({
            _id: classId,
            students: userId
        });

        return !!classroom;
    }

    async classes(userId) {
        return await this.classModel.find({
            students: userId
        });
    }


    async addStudentToClass(classId, studentId) {
        return await this.classModel.findByIdAndUpdate(
            classId,
            {
                $addToSet: {
                    students: studentId
                }
            },
            { new: true }
        )
    }
}


