/** @type {import('ts-jest').JestConfigWithTsJest} */
module.exports = {
  preset: "ts-jest",
  testEnvironment: "node",
  transform: {
    "^.+\\.tsx?$": "ts-jest",
    "\\.mustache$": "<rootDir>/test/mustache-transformer.cjs",
  },
  collectCoverage: true,
  coverageDirectory: "coverage",
  testPathIgnorePatterns: ["<rootDir>/lib/"],
};
