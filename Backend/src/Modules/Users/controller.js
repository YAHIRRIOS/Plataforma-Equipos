export class UserController {
  constructor(userService) {
    this.userService = userService;
  }

  createUser = async (req, res) => {
    try {
      const { name, email, password } = req.body;
      const newUser = await this.userService.createUser({
        name,
        email,
        password
      });

      res.status(201).json({
        message: 'Usuario creado exitosamente',
        user: {
          name: newUser.name,
          email: newUser.email
        }
      });
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  };

  sendRecoveryCode = async (req, res) => {
    const { email } = req.body;
    const ip = req.ip;
    try {
      await this.userService.sendRecoveryPassword(email, ip);
      res.status(200).json({
        message: 'Si el correo está registrado, recibirás un código de recuperación'
      });
    } catch (e) {
      res.status(400).json({ error: e.message });
    }
  };

  updatePassword = async (req, res) => {
    try {
      const { code, newPassword } = req.body;
      await this.userService.updatePassword(code, newPassword);
      res.status(200).json({ message: 'Contraseña actualizada correctamente' });
    } catch (e) {
      res.status(400).json({ error: e.message });
    }
  };

  updateInformation = async (req, res) => {
    try {
      const { name, email, password } = req.body;
      const userId = req.user.id;
      const updatedUser = await this.userService.updateUserInformation(userId, name, email, password);

      res.status(200).json({
        message: 'Datos actualizados correctamente',
        user: updatedUser
      });
    } catch (e) {
      res.status(400).json({ error: e.message });
    }
  };
}
