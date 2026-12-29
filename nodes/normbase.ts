import type { Node, NodeDef, NodeMessage } from "node-red";

// Node-RED adds the methods of Node when the type is registered
interface NormBase extends Node {}

abstract class NormBase {

    protected cfg: NormBase.Config;
    protected values: Record<string, number> = {};
    protected queue: string[] = [];

    protected constructor(config: NormBase.Config) {
        this.cfg = config;
    }

    protected abstract getNorms(): NormBase.Norms;

    public onMessage(msg: NodeMessage): void
    {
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
        this.values[topic] = msg.payload as number;
        const vals = Object.values(this.values);
        if (vals.length < count) return;

        const norms = this.getNorms();

        if (this.cfg.topic.length > 0) msg.topic = this.cfg.topic;
        msg.payload = norms[this.cfg.kind](vals);

        this.send(msg);
    }

}

namespace NormBase {
    export type Norms = Record<string, (arr: number[]) => number>;

    export interface Config extends NodeDef {
        topic: string;
        count: number | string;     // the editor stores inputs as string
        kind: string;
    }
}

export = NormBase;
