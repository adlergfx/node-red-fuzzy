import type { NodeAPI } from "node-red";
import NormBase = require("./normbase");

let RED: NodeAPI;

class TNorm extends NormBase {

    public static readonly Norms: NormBase.Norms = {
        "Minimum": (arr) => Math.min(...arr),
        "Product": (arr) => arr.reduce((acc, curr) => acc * curr, 1),
        "Luka": (arr) => arr.reduce((acc, curr) => Math.max(0, acc + curr - 1), 1),
    };

    public constructor(config: NormBase.Config) {
        super(config);
        RED.nodes.createNode(this, config);
        this.on("input", this.onMessage);
    }

    protected getNorms(): NormBase.Norms
    {
        return TNorm.Norms;
    }

}

export = function(red: NodeAPI): void
{
    RED = red;
    RED.nodes.registerType("T-Norm", TNorm as any, {
        settings: {
            tNormKinds: {
                value: Object.keys(TNorm.Norms),
                exportable: true
            }
        }
    });
};
