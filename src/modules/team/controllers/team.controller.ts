import type { Request, Response } from "express";
import { companyTeams } from "../services/team-names.service.js";
import { teamService } from "../services/team.service.js";
import type { AddStaffInput, UpdateStaffInput } from "../types/team.types.js";

type StaffParams = { userId: string };

const clientIdOf = (req: Request) => req.user!.clientId!;

/** Client owner: the staff logins of their company. Errors reach the error handler (Express 5). */
export class TeamController {
  list = async (req: Request, res: Response) => {
    const [members, teams] = await Promise.all([teamService.list(clientIdOf(req)), companyTeams(clientIdOf(req))]);
    res.json({ members, teams });
  };

  add = async (req: Request, res: Response) => {
    res.status(201).json(await teamService.add(clientIdOf(req), req.body as AddStaffInput, req.user!.id));
  };

  update = async (req: Request<StaffParams>, res: Response) => {
    res.json({ member: await teamService.update(clientIdOf(req), req.params.userId, req.body as UpdateStaffInput) });
  };

  setEnabled = async (req: Request<StaffParams>, res: Response) => {
    const { enabled } = req.body as { enabled: boolean };
    res.json({ member: await teamService.setEnabled(clientIdOf(req), req.params.userId, enabled, req.user!.id) });
  };

  resendInvite = async (req: Request<StaffParams>, res: Response) => {
    res.json(await teamService.resendInvite(clientIdOf(req), req.params.userId));
  };

  remove = async (req: Request<StaffParams>, res: Response) => {
    await teamService.remove(clientIdOf(req), req.params.userId, req.user!.id);
    res.status(204).end();
  };
}

export const teamController = new TeamController();
