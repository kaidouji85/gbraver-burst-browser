import fs from "node:fs/promises";

import CleanCSS from "clean-css";
import postcss from "postcss";
import postcssPresetEnv from "postcss-preset-env";

/**
 * クリティカルCSSを生成する
 * @param {string} cssFilePath CSSファイルのパス
 * @returns {Promise<string>} クリティカルCSS
 */
export async function createCriticalCSS(cssFilePath) {
  const css = await fs.readFile(cssFilePath, "utf-8");
  const afterPostCSS = await postcss([postcssPresetEnv()]).process(css, {
    from: cssFilePath,
  });
  return new CleanCSS({}).minify(afterPostCSS.css).styles;
}
