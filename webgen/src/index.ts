import { WebGenerator } from "./WebGenerator.ts";

const rootUrl = "https://innohurrytocode.github.io/";
const outdir = "../dist/";
const webGenerator = new WebGenerator(rootUrl, outdir);

webGenerator.init();
webGenerator.removeOldOut();
webGenerator.copyAllAssets();
webGenerator.copyPageAssets();
webGenerator.generateAllPages();
