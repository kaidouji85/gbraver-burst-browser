import Handlebars from "handlebars";

import {
  ImageResolution,
  ImageResolutions,
} from "../../../../config/browser-config";
import { ROOT_CLASS } from "./class-name";
import imageResolutionTemplateSource from "./image-resolution.hbs";

/** handlebarsテンプレート */
const imageResolutionTemplate = Handlebars.compile(
  imageResolutionTemplateSource,
);

/** 画像解像度オプション */
type ImageResolutionOption = {
  /** ラベル */
  label: string;
  /** 説明文 */
  description: string;
};

/** 画像解像度オプションをあつめたもの */
const ImageResolutionOptions: Record<ImageResolution, ImageResolutionOption> = {
  auto: {
    label: "自動",
    description:
      "デバイスに応じた解像度が自動選択されます。PC、タブレットは「高画質」、モバイルは「軽量」が選択されます。",
  },
  high: {
    label: "高解像度",
    description:
      "PC、タブレットなどの高性能端末向けに、高解像度の画像を使用します。",
  },
  low: {
    label: "軽量",
    description: "モバイルなどの低性能端末向けに、低解像度の画像を使用します。",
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
