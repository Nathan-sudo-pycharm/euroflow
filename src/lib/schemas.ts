import { z } from "zod";
import { CURRENCIES, asCents } from "./currency";

export const CurrencySchema = z.enum(CURRENCIES);
export const CentsSchema = z.number().int().transform(asCents);


