import {
  ImageResolution,
  ImageResolutions,
} from "../../../../config/browser-config";
import { ROOT_CLASS } from "./class-name";
import imageResolutionTemplate from "./image-resolution.hbs";

const ImageResolutionLabels: Record<ImageResolution, string> = {
  "system-default": "システム標準",
  high: "高",
  low: "低",
};

/**
 * 画像解像度のラジオボタン要素HTMLを生成する
 * @param selected 選択中の画像解像度
 * @returns 生成結果
 */
export const imageResolutionOptions = (selected: ImageResolution) =>
  ImageResolutions.map((value) =>
    imageResolutionTemplate({
      ROOT_CLASS,
      value,
      label: ImageResolutionLabels[value],
      checked: value === selected ? "checked" : "",
    }),
  ).join("");
