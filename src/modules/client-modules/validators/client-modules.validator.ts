import Joi from "joi";
import { moduleKeys } from "../utils/module-state.js";

const key = Joi.string().valid(...moduleKeys()).required();

export const accountModuleParamsSchema = Joi.object({ key });
export const clientModulesParamsSchema = Joi.object({ id: Joi.string().uuid().required() });
export const clientModuleParamsSchema = Joi.object({ id: Joi.string().uuid().required(), key });

export const installSchema = Joi.object({ installed: Joi.boolean().required() });
export const adminModuleSchema = Joi.object({ installed: Joi.boolean(), allowed: Joi.boolean() }).min(1);
