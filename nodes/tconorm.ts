import type { NodeAPI } from "node-red";
import NormBase = require("./normbase");

let RED: NodeAPI;

class TCoNorm extends NormBase {

    public static readonly Norms: NormBase.Norms = {
        "Maximum": (arr) => Math.max(...arr),
        "Product": (arr) => arr.reduce((acc, curr) => acc + curr - acc * curr, 0),
        "Luka": (arr) => arr.reduce((acc, curr) => Math.min(1, acc + curr), 0),
    };

    public constructor(config: NormBase.Config) {
        super(config);
        RED.nodes.createNode(this, config);
        this.on("input", this.onMessage);
    }

    protected getNorms(): NormBase.Norms
    {
        return TCoNorm.Norms;
    }

}

export = function(red: NodeAPI): void
{
    RED = red;
    RED.nodes.registerType("T-Conorm", TCoNorm as any, {
        settings: {
            tConormKinds: {
                value: Object.keys(TCoNorm.Norms),
                exportable: true
            }
        }
    });
};
