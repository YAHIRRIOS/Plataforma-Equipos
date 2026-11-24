export class ClassController {
  constructor(classService, storageProvider) {
    this.classService = classService;
    this.storageProvider = storageProvider;
  }

  create = async (req, res) => {
    try {
      const { name, description, allow_student_announcements } = req.body;

      const data = {
        name,
        description,
        allow_student_announcements:
          allow_student_announcements === true || allow_student_announcements === 'true'
      };

      const ownerId = req.user.id;

      if (req.file) {
        const file = await this.storageProvider.upload(req.file);
        data.image = file.url;
      }

      const newClass = await this.classService.create(data, ownerId);
      res.status(201).json({ newClass });
    } catch (e) {
      res.status(400).json({
        message: 'Error al crear la clase',
        error: e.message
      });
    }
  };

  getClasses = async (req, res) => {
    try {
      const owner = req.user.id;
      const ownerClasses = await this.classService.getClasses(owner);
      res.status(200).json({ ownerClasses });
    } catch (e) {
      res.status(400).json({ error: e.message });
    }
  };
}
