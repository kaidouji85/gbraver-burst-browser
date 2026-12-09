import {
  ImageResolution,
  ImageResolutions,
} from "../../../../config/browser-config";
import { ROOT_CLASS } from "./class-name";
import imageResolutionTemplate from "./image-resolution.hbs";

type ImageResolutionOption = {
  label: string;
  description: string;
};

const ImageResolutionOptions: Record<ImageResolution, ImageResolutionOption> = {
  "system-default": {
    label: "システム標準",
    description: "システム標準の画像解像度を使用します。",
  },
  high: {
    label: "高",
    description: "画質を優先します。端末への負荷が高くなる場合があります。",
  },
  low: {
    label: "低",
    description: "画質を抑えて、端末への負荷を軽減します。",
  },
};

/**
 * 画像解像度のラジオボタン要素HTMLを生成する
 * @param selected 選択中の画像解像度
 * @returns 生成結果
 */
export const imageResolutionOptions = (selected: ImageResolution) =>
  ImageResolutions.map((value) => {
    const { label, description } = ImageResolutionOptions[value];
    return imageResolutionTemplate({
      ROOT_CLASS,
      value,
      label,
      description,
      checked: value === selected ? "checked" : "",
    });
  }).join("");
