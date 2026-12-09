import { z } from "zod";

import { ImageResolutions } from "../browser-config";

/** 画像解像度 zod schema */
export const ImageResolutionSchema = z.enum(ImageResolutions);
