import Joi from "joi";
import { RELEASE_PAGES } from "../types/production.types.js";

export const productionSiteParamsSchema = Joi.object({ id: Joi.string().guid().required() });
export const productionJobParamsSchema = Joi.object({ id: Joi.string().guid().required(), jobId: Joi.string().guid().required() });
export const productionReleaseParamsSchema = Joi.object({ id: Joi.string().guid().required(), releaseId: Joi.string().guid().required() });

const label = Joi.string().trim().max(160).allow("", null);
const note = Joi.string().trim().max(300).allow("", null);
const page = Joi.string().valid(...RELEASE_PAGES);

/** Form fields sent with the zip. */
export const uploadSchema = Joi.object({ label, note, page });
export const jobSchema = Joi.object({ label: label.required() });
export const releaseSchema = Joi.object({ note, live: Joi.boolean(), page }).min(1);

export const connectKeyParamsSchema = Joi.object({ id: Joi.string().guid().required(), keyId: Joi.string().guid().required() });
export const connectKeySchema = Joi.object({ name: Joi.string().trim().min(1).max(80).required() });
/** The extension's job name, as the SketchUp side allows it. */
export const nextRevisionQuerySchema = Joi.object({ project: Joi.string().pattern(/^[A-Za-z0-9_-]{1,48}$/).required() });
export const connectUploadSchema = Joi.object({ note });
