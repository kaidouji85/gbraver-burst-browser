import {
  ImageResolution,
  ImageResolutions,
} from "../../../../config/browser-config";
import { ROOT_CLASS } from "./class-name";
import imageResolutionTemplate from "./image-resolution.hbs";

/** 画像解像度オプション */
type ImageResolutionOption = {
  /** ラベル */
  label: string;
  /** 説明文 */
  description: string;
};

/** 画像解像度オプションをあつめたもの */
const ImageResolutionOptions: Record<ImageResolution, ImageResolutionOption> = {
  "system-default": {
    label: "自動",
    description:
      "デバイスに応じた解像度が自動選択されます。PC、タブレットは「高」、低性能端末は「低」が選択されます。",
  },
  high: {
    label: "高",
    description:
      "高解像度の画像を使用します。PC、タブレットなどの高性能端末向けです。",
  },
  low: {
    label: "低",
    description: "低解像度の画像を使用します。低性能端末向けです。",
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
