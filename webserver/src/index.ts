import { WebServer } from "./WebServer.ts";

const webServer = new WebServer(8000, "../dist/");

webServer.start();
