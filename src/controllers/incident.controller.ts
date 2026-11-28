import { Request, Response } from 'express';

export class IncidentController {
  public static createIncident = (req: Request, res: Response): void => {
    // TODO: crear novedad asociada a un equipo o ambiente (req.body).
    res.status(501).json({ success: false, message: 'El registro de novedades todavía no está implementado.' });
  };

  public static getIncidents = (req: Request, res: Response): void => {
    // TODO: historial completo de incidencias.
    res.status(501).json({ success: false, message: 'El historial de novedades todavía no está implementado.' });
  };

  // PATCH: estado de la novedad (PENDIENTE → EN_PROCESO → RESUELTA).
  public static updateIncident = (req: Request, res: Response): void => {
    const { id } = req.params;
    res.status(501).json({ success: false, message: `La actualización parcial de la novedad ${id} todavía no está implementada.` });
  };
}
