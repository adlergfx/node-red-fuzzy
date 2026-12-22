const NormBase = require("./normbase");

let RED = undefined;

function TCoNorm(config){

    RED.nodes.createNode(this, config);
    NormBase.call(this,config);
    this.on("input", this.onMessage);
}

TCoNorm.Norms = {
    "Maximum": (arr)=>Math.max(...arr),
    "Product": (arr)=>arr.reduce((acc, curr) => acc + curr - acc * curr, 1),
    "Luka": (arr)=>arr.reduce((acc, curr) => Math.min(1,acc + curr), 0),
};

TCoNorm.prototype = Object.assign(Object.create(NormBase.prototype), {

    getNorms: function(){
        return TCoNorm.Norms;
    }
});

function init(red)
{
    RED = red;
    RED.nodes.registerType("T-Conorm", TCoNorm, {
        settings: {
            tConormKinds: {
                value: Object.keys(TCoNorm.Norms),
                exportable: true
            }
        }
    });
}

module.exports = init;