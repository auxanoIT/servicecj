import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = [{ ignores: ["legacy-itshop/**"] }, ...nextVitals, ...nextTs];

export default eslintConfig;
