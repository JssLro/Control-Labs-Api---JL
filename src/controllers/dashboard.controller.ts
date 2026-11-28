import { Request, Response } from 'express';

export class DashboardController {
  // Resumen consolidado: usuarios, ambientes activos, equipos operativos y novedades críticas sin resolver.
  public static getSummary = (req: Request, res: Response): void => {
    // TODO: calcular los contadores desde las demás fuentes (consulta agregada, solo lectura).
    res.status(501).json({ success: false, message: 'El resumen del panel todavía no está implementado.' });
  };
}
