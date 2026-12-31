import { createServer, IncomingMessage, Server, ServerResponse } from "node:http";
import * as fs from "node:fs/promises";
import * as path from "node:path";
import { MIME } from "./MIME.ts";

export class WebServer
{
    _port: number;
    _root: string;
    _server: Server;

    constructor(port: number, root: string)
    {
        this._port = port;
        this._root = root;
        this._server = createServer(this.onIncoming.bind(this));
    }

    onStarted(): void
    {
        console.log(`Serving ${this._root} at http://localhost:${this._port}/`);
    }

    start(): void
    {
        this._server.listen(this._port, this.onStarted.bind(this));
    }

    getRelativePath(requestUrl: string): string
    {
        const urlPath = requestUrl.split("?")[0] ?? "";
        const decodedPath = decodeURIComponent(urlPath);
        const relativePath = decodedPath === "/" ? "index.html" : decodedPath.slice(1);
        return relativePath;
    }

    async onIncoming(request: IncomingMessage, response: ServerResponse): Promise<void>
    {
        const requestUrl = request.url ?? "";
        const requestedFile = this.getRelativePath(requestUrl);
        let filePath = path.join(this._root, requestedFile);

        try
        {
            // handle implicit html urls
            let extension = path.extname(filePath);

            if (extension === "")
            {
                filePath += ".html";
                extension = ".html";
            }

            // send data
            const fileContent = await fs.readFile(filePath);
            const contentType = MIME[extension] ?? "application/octet-stream";
            response.writeHead(200, { "Content-Type": contentType });
            response.end(fileContent);
        }
        catch
        {
            response.writeHead(404, { "Content-Type": "text/plain" });
            response.end("Not found: " + requestUrl);
        }
    }
}
