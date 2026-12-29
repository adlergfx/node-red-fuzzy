import type { Node, NodeAPI, NodeDef, NodeMessage } from "node-red";

let RED: NodeAPI;

// Node-RED adds the methods of Node when the type is registered
interface FuzzyNot extends Node {}

class FuzzyNot {

    public constructor(config: NodeDef) {
        RED.nodes.createNode(this, config);
        this.on("input", this.onMessage);
    }

    public onMessage(msg: NodeMessage): void
    {
        msg.payload = 1 - (msg.payload as number);
        this.send(msg);
    }

}

export = function(red: NodeAPI): void
{
    RED = red;
    RED.nodes.registerType("Not", FuzzyNot as any);
};
