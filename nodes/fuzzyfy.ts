import type { Node, NodeAPI, NodeDef, NodeMessage } from "node-red";
import FuzzySet = require("../core/fuzzyset");
import { EaseIn, EaseOut, Triangle, Trapez } from "../core/fuzzy";

let RED: NodeAPI;

interface FuzzyfyConfig extends NodeDef {
    topic: string;
    kind: number | string;      // the editor stores inputs as string
    points: [number, number, number, number];
}

// Node-RED adds the methods of Node when the type is registered
interface Fuzzyfy extends Node {}

class Fuzzyfy {

    private cfg: FuzzyfyConfig;
    private func: FuzzySet | undefined = undefined;

    public constructor(config: FuzzyfyConfig) {
        RED.nodes.createNode(this, config);
        this.cfg = config;
        const p = config.points;
        switch (+config.kind)
        {
            case 0: this.func = new EaseIn(p[0], p[1]); break;
            case 1: this.func = new EaseOut(p[0], p[1]); break;
            case 2: this.func = new Triangle(p[0], p[1], p[2]); break;
            case 3: this.func = new Trapez(p[0], p[1], p[2], p[3]); break;
        }

        this.on("input", this.onMessage);
    }

    public onMessage(msg: NodeMessage): void
    {
        if (this.func === undefined)
        {
            this.error("Not implemented", msg);
            return;
        }

        msg.payload = this.func.fuzzyfy(+(msg.payload as number));
        if (this.cfg.topic.length > 0) msg.topic = this.cfg.topic;
        this.send(msg);
    }

}

export = function(red: NodeAPI): void
{
    RED = red;
    RED.nodes.registerType("Fuzzyfy", Fuzzyfy as any);
};
