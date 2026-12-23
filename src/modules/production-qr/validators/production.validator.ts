import Joi from "joi";

export const productionSiteParamsSchema = Joi.object({ id: Joi.string().guid().required() });
export const productionJobParamsSchema = Joi.object({ id: Joi.string().guid().required(), jobId: Joi.string().guid().required() });
export const productionReleaseParamsSchema = Joi.object({ id: Joi.string().guid().required(), releaseId: Joi.string().guid().required() });

const label = Joi.string().trim().max(160).allow("", null);
const note = Joi.string().trim().max(300).allow("", null);

/** Form fields sent with the zip. */
export const uploadSchema = Joi.object({ label, note });
export const jobSchema = Joi.object({ label: label.required() });
export const releaseSchema = Joi.object({ note, live: Joi.boolean() }).min(1);
