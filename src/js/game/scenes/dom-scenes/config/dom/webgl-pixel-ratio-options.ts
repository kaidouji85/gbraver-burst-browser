import Mustache from "mustache";

import {
  WebGLPixelRatio,
  WebGLPixelRatios,
} from "../../../../config/browser-config";
import { ROOT_CLASS } from "./class-name";
import webglPixelRatioTemplateSource from "./webgl-pixel-ratio.mustache";

/**
 * 戦闘画面ピクセルレートのラジオボタン要素HTMLを生成する
 * @param selected 選択中の戦闘画面のピクセルレート
 * @returns 生成結果
 */
export const webGLPixelRatioOptions = (selected: WebGLPixelRatio) =>
  WebGLPixelRatios.map((value) => {
    const checked = value === selected ? "checked" : "";
    const pixelRatio = Number(value).toFixed(2);
    return Mustache.render(webglPixelRatioTemplateSource, {
      ROOT_CLASS,
      value,
      checked,
      pixelRatio,
    });
  }).reduce((a, b) => a + b);
