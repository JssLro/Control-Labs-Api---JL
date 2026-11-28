import { Request, Response } from 'express';

export class EquipmentController {
  public static createEquipment = (req: Request, res: Response): void => {
    // TODO: registrar equipo vinculado a un ambiente (roomId en req.body).
    res.status(501).json({ success: false, message: 'El registro de equipos todavía no está implementado.' });
  };

  public static getEquipment = (req: Request, res: Response): void => {
    const { roomId } = req.query; // filtro opcional: GET /equipment?roomId=<uuid>
    // TODO: listar todos o filtrar por ambiente.
    res.status(501).json({
      success: false,
      message: roomId
        ? `El listado de equipos del ambiente ${String(roomId)} todavía no está implementado.`
        : 'El listado de equipos todavía no está implementado.'
    });
  };

  // PATCH: estado técnico (p. ej. MANTENIMIENTO) o ubicación.
  public static updateEquipment = (req: Request, res: Response): void => {
    const { id } = req.params;
    res.status(501).json({ success: false, message: `La actualización parcial del equipo ${id} todavía no está implementada.` });
  };
}
