import { Router, type NextFunction, type Request, type Response } from "express";
import Joi from "joi";
import { UserRole } from "../../common/constants/roles.js";
import { authenticate, authorize } from "../../common/middleware/authenticate.js";
import { rateLimit } from "../../common/middleware/rate-limit.js";
import { validate } from "../../common/middleware/validate.js";
import { appointmentWhatsAppAdminService } from "./appointment-whatsapp-admin.service.js";
import { adminParamsSchema } from "./appointment-booking.validator.js";

type Handler = (req: Request, res: Response) => Promise<void>;
const handle = (fn: Handler) => (req: Request, res: Response, next: NextFunction) => fn(req, res).catch(next);
const websiteId = (req: Request) => String(req.params.id);

/** Website owner: /api/websites/:id/appointments/whatsapp (booking updates on WhatsApp). */
const appointmentWhatsAppRouter = Router({ mergeParams: true });
appointmentWhatsAppRouter.use(authenticate, authorize(UserRole.SUPER_ADMIN, UserRole.CLIENT, UserRole.PARTNER), validate(adminParamsSchema, "params"));

appointmentWhatsAppRouter.get(
  "/",
  handle(async (req, res) => {
    res.json({ whatsapp: await appointmentWhatsAppAdminService.get(websiteId(req), req.user!) });
  }),
);

appointmentWhatsAppRouter.put(
  "/",
  validate(Joi.object({ enabled: Joi.boolean().required() })),
  handle(async (req, res) => {
    const { enabled } = req.body as { enabled: boolean };
    res.json({ whatsapp: await appointmentWhatsAppAdminService.setEnabled(websiteId(req), req.user!, enabled) });
  }),
);

appointmentWhatsAppRouter.post(
  "/templates",
  rateLimit({ name: "appointment-whatsapp-templates", max: 10, windowSeconds: 60 * 60 }),
  handle(async (req, res) => {
    res.json({ whatsapp: await appointmentWhatsAppAdminService.submitTemplates(websiteId(req), req.user!) });
  }),
);

export default appointmentWhatsAppRouter;
