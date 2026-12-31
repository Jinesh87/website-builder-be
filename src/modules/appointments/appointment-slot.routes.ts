import { Router, type NextFunction, type Request, type Response } from "express";
import Joi from "joi";
import { UserRole } from "../../common/constants/roles.js";
import { authenticate, authorize } from "../../common/middleware/authenticate.js";
import { validate } from "../../common/middleware/validate.js";
import { appointmentSlotService, type CreateSlotsInput } from "./appointment-slot.service.js";
import { createSlotsSchema, deleteSlotsSchema, listSlotsQuerySchema, slotParamsSchema, updateSlotSchema } from "./appointment-slot.validator.js";
import { SLOT_RULES } from "../team/rules/booking-rules.js";
import { staffGate } from "../team/staff-gate.js";

type Handler = (req: Request, res: Response) => Promise<void>;
const handle = (fn: Handler) => (req: Request, res: Response, next: NextFunction) => fn(req, res).catch(next);

const websiteParams = validate(Joi.object({ id: Joi.string().guid().required() }), "params");

/** Website owner: /api/websites/:id/appointments/slots — the times visitors can book. */
const appointmentSlotsRouter = Router({ mergeParams: true });
appointmentSlotsRouter.use(authenticate, authorize(UserRole.SUPER_ADMIN, UserRole.CLIENT, UserRole.PARTNER, UserRole.STAFF), staffGate(SLOT_RULES));

appointmentSlotsRouter.get(
  "/",
  websiteParams,
  validate(listSlotsQuerySchema, "query"),
  handle(async (req, res) => {
    const slots = await appointmentSlotService.list(String(req.params.id), req.user!, req.query as { from?: string; to?: string });
    res.json({ slots });
  }),
);

appointmentSlotsRouter.post(
  "/",
  websiteParams,
  validate(createSlotsSchema),
  handle(async (req, res) => {
    res.status(201).json(await appointmentSlotService.create(String(req.params.id), req.user!, req.body as CreateSlotsInput));
  }),
);

appointmentSlotsRouter.post(
  "/delete",
  websiteParams,
  validate(deleteSlotsSchema),
  handle(async (req, res) => {
    res.json(await appointmentSlotService.remove(String(req.params.id), req.user!, (req.body as { ids: string[] }).ids));
  }),
);

appointmentSlotsRouter.patch(
  "/:slotId",
  validate(slotParamsSchema, "params"),
  validate(updateSlotSchema),
  handle(async (req, res) => {
    const slot = await appointmentSlotService.update(String(req.params.id), String(req.params.slotId), req.user!, req.body as { capacity: number });
    res.json({ slot });
  }),
);

export default appointmentSlotsRouter;
