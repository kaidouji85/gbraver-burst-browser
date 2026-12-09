import { DefaultConfig } from "../../../../../src/js/game/config/default-config";
import {
  loadBrowserConfig,
  saveBrowserConfig,
} from "../../../../../src/js/game/config/repository/local-storage";

const storage = new Map<string, string>();

beforeEach(() => {
  storage.clear();
  Object.defineProperty(globalThis, "localStorage", {
    configurable: true,
    value: {
      getItem: (key: string) => storage.get(key) ?? null,
      setItem: (key: string, value: string) => storage.set(key, value),
    },
  });
});

test("画像解像度をLocalStorageに保存して読み込める", () => {
  saveBrowserConfig({ ...DefaultConfig, imageResolution: "high" });

  expect(loadBrowserConfig().imageResolution).toBe("high");
});

test("未保存の画像解像度はsystem-defaultで読み込まれる", () => {
  expect(loadBrowserConfig().imageResolution).toBe("system-default");
});
