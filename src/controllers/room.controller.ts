import { Request, Response } from 'express';

export class RoomController {
  public static getRooms = (req: Request, res: Response): void => {
    // TODO: listar espacios físicos y laboratorios.
    res.status(501).json({ success: false, message: 'El listado de ambientes todavía no está implementado.' });
  };

  public static createRoom = (req: Request, res: Response): void => {
    // TODO: crear ambiente con capacidad y ubicación (req.body).
    res.status(501).json({ success: false, message: 'La creación de ambientes todavía no está implementada.' });
  };

  // PATCH: cambia solo atributos enviados (p. ej. capacidad o estado operativo).
  public static updateRoom = (req: Request, res: Response): void => {
    const { id } = req.params;
    res.status(501).json({ success: false, message: `La actualización parcial del ambiente ${id} todavía no está implementada.` });
  };
}
