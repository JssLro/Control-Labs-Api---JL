import { Request, Response } from 'express';

export class UserController {
  public static getUsers = (req: Request, res: Response): void => {
    // TODO: listar usuarios (filtros opcionales en req.query) vía servicio.
    res.status(501).json({ success: false, message: 'El listado de usuarios todavía no está implementado.' });
  };

  public static createUser = (req: Request, res: Response): void => {
    // TODO: registrar perfil (estudiante, docente, administrador) con req.body.
    res.status(501).json({ success: false, message: 'El registro de usuarios todavía no está implementado.' });
  };

  public static getUserById = (req: Request, res: Response): void => {
    const { id } = req.params;
    res.status(501).json({ success: false, message: `La consulta del usuario ${id} todavía no está implementada.` });
  };

  // PATCH: modificación parcial de rol, estado de cuenta o contraseña (solo los campos enviados en req.body).
  public static updateUser = (req: Request, res: Response): void => {
    const { id } = req.params;
    res.status(501).json({ success: false, message: `La actualización parcial del usuario ${id} todavía no está implementada.` });
  };

  // DELETE lógico: marca el usuario como inactivo, no borra la fila.
  public static deleteUser = (req: Request, res: Response): void => {
    const { id } = req.params;
    res.status(501).json({ success: false, message: `La eliminación lógica del usuario ${id} todavía no está implementada.` });
  };
}
