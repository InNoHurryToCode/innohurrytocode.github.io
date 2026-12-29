import { createServer, IncomingMessage, Server, ServerResponse } from "node:http";
import * as fs from "node:fs/promises";
import * as path from "node:path";
import { MIME } from "./MIME.ts";

export class WebServer
{
    _port: number;
    _root: string;
    _server: Server;

    onStarted(): void
    {
        console.log(`Serving ${this._root} at http://localhost:${this._port}/`);
    }

    start()
    {
        this._server.listen(this._port, this.onStarted.bind(this));
    }

    getRelativePath(url: string): string
    {
        const urlPath = url.split("?")[0] ?? "";
        const decodedPath = decodeURIComponent(urlPath);
        const relativePath = decodedPath === "/" 
            ? "index.html"
             : decodedPath.slice(1);

        return relativePath;
    }

    async onIncoming(request: IncomingMessage, response: ServerResponse): Promise<void>
    {
        const url = request.url ?? "";
        const file = this.getRelativePath(url);
        let filepath = path.join(this._root, file);

        try
        {
            // handle implicit html urls
            let ext = path.extname(filepath);

            if (ext === "")
            {
                filepath += ".html";
                ext = ".html";
            }

            // send data
            const data = await fs.readFile(filepath);
            const type = MIME[ext] ?? "application/octet-stream";
            response.writeHead(200, { "Content-Type": type });
            response.end(data);
        }
        catch
        {
            response.writeHead(404, { "Content-Type": "text/plain" });
            response.end("Not found: " + url);
        }
    }

    constructor(port: number, root: string)
    {
        this._port = port;
        this._root = root;
        this._server = createServer(this.onIncoming.bind(this));
    }
}
