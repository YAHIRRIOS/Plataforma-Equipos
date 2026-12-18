import { json } from "express";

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
  addStudent = async (req, res) => {

    try {
      const userId = req.user.id
      const { code } = req.body
      if (!userId) return res.status(401).json({ message: "Necesitas iniciar sesion primero" })
      if (!code) return res.status(400).json({ message: "Código de clase requerido" })

      await this.classService.joinByCode(code, userId)
      res.status(200).json({ message: "Estudiante agregado correctamente" })

    } catch (e) {
      res.status(400).json({ message: e.message || "Error al agregar estudiante a la clase" })
    }

  }
}

