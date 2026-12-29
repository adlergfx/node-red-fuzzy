import type { Node, NodeAPI, NodeDef, NodeMessage } from "node-red";
import { PLF, Vec } from "../core/plf";

let RED: NodeAPI;

interface CoMConfig extends NodeDef {
    topic?: string;
    count: number | string;     // the editor stores inputs as string
    method: "max" | "mom" | "fom" | "lom" | "com";
}

// Node-RED adds the methods of Node when the type is registered
interface CoM extends Node {}

class CoM {

    private cfg: CoMConfig;
    private values: Record<string, Vec[]> = {};
    private queue: string[] = [];

    public constructor(config: CoMConfig) {
        RED.nodes.createNode(this, config);
        this.cfg = config;
        this.on("input", this.onMessage);
    }

    private isValid(cp: unknown): cp is { x: number, y: number }[]
    {
        if (!Array.isArray(cp)) return false;
        return cp.every((e) => e.x !== undefined && e.y !== undefined);
    }

    private fromMaximum(plf: PLF): Vec
    {
        const method = this.cfg.method;
        const maxima = plf.getMaxima();

        if (maxima.length === 0) return new Vec();
        const y = maxima[0].y;

        //if (method === "max") return maxima[0].x;
        if (method === "mom") return new Vec(maxima.reduce((acc, curr) => acc + curr.x, 0) / maxima.length, y);

        const xval = maxima.map((v) => v.x).sort();
        if (method === "fom") return new Vec(xval[0], y);

        // lom
        return new Vec(xval[xval.length - 1], y);
    }

    private getCenterOfMass(plf: PLF): Vec
    {
        const center: Vec[] = [];
        const eps = 0.0001;
        let totalArea = 0;
        for (const e of plf.getEdges())
        {
            const d = e.direction;
            const yMin = Math.min(e.p0.y, e.p1.y);
            const dy = Math.abs(d.y);
            const dx = Math.abs(d.x);
            const area = dx * yMin + (dx * dy) * 0.5;   // Trapezfläche
            center.push(
                new Vec(area * 0.5 * (e.p1.x + e.p0.x),
                        area * 0.5 * (e.p1.y + e.p0.y))
            );    // 0.5 to take the mid. y is only relevant for area
            totalArea += area;
        }

        if (totalArea < eps) return new Vec();

        return Vec.Mul(center.reduce((acc, curr) => Vec.Add(acc, curr), new Vec()), 1.0 / totalArea);
    }

    public onMessage(msg: NodeMessage): void
    {
        if (!this.isValid(msg.payload)) return;

        const topic = String(msg.topic);
        const count = +this.cfg.count;

        if (this.values[topic] === undefined) {
            this.queue.push(topic);
            while (this.queue.length > count)
            {
                const old = this.queue.shift()!;
                delete this.values[old];
            }
        }
        // the payload may contain plain objects
        this.values[topic] = msg.payload.map((p) => new Vec(p.x, p.y));
        if (this.queue.length < count) return;

        // PLF.add changes points while merging, so hand over copies
        const plfs = Object.values(this.values).map((v) => new PLF().add(...v.map((p) => p.copy())));
        const plf = plfs.reduce((acc, curr) => acc.union(curr), new PLF());

        if (this.cfg.topic) msg.topic = this.cfg.topic;

        switch (this.cfg.method)
        {
            case "max":
            case "mom":
            case "fom":
            case "lom": msg.payload = this.fromMaximum(plf); break;
            case "com": msg.payload = this.getCenterOfMass(plf); break;
        }
        this.send(msg);
    }

}

export = function(red: NodeAPI): void
{
    RED = red;
    RED.nodes.registerType("CoM", CoM as any);
};
