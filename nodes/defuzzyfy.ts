import type { Node, NodeAPI, NodeDef, NodeMessage } from "node-red";
import { PLF, Vec } from "../core/plf";

let RED: NodeAPI;

type Kind = "easein" | "easeout" | "triangle" | "trapez";

interface DeFuzzyfyConfig extends NodeDef {
    topic: string;
    kind: Kind;
    min: number | string;       // the editor stores inputs as string
    max: number | string;
    points: [number, number, number, number];
}

// y values of the control points
const Y_SET: Record<Kind, number[]> = {
    "easein": [0, 1],
    "easeout": [1, 0],
    "triangle": [0, 1, 0],
    "trapez": [0, 1, 1, 0]
};

// Node-RED adds the methods of Node when the type is registered
interface DeFuzzyfy extends Node {}

class DeFuzzyfy {

    private cfg: DeFuzzyfyConfig;

    public constructor(config: DeFuzzyfyConfig) {
        RED.nodes.createNode(this, config);
        this.cfg = config;
        this.on("input", this.onMessage);
    }

    private getCP(): PLF
    {
        const py = Y_SET[this.cfg.kind || "easein"];

        const p = py.map((e, i) => new Vec(this.cfg.points[i], e));
        const plf = new PLF().add(...p);

        const range = plf.getRange();
        if (range.length === 0) return plf;
        const min = +this.cfg.min || 0;
        const max = +this.cfg.max || 0;
        if (min < range[0]) plf.add(new Vec(min, plf.eval(min)));
        if (max > range[1]) plf.add(new Vec(max, plf.eval(max)));
        return plf;
    }

    public onMessage(msg: NodeMessage): void
    {
        const y = msg.payload as number;
        const plf = this.getCP();
        const t = this.cfg.topic;

        const splitted = plf.cut(y);

        if (t.length > 0) msg.topic = t;

        msg.payload = splitted.pnts;
        this.send(msg);
    }

}

export = function(red: NodeAPI): void
{
    RED = red;
    RED.nodes.registerType("DeFuzzyfy", DeFuzzyfy as any);
};
