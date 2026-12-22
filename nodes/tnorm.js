const NormBase = require("./normbase");
let RED = undefined;

function TNorm(config){

    RED.nodes.createNode(this, config);
    NormBase.call(this, config);
    this.on("input", this.onMessage);
}

TNorm.Norms = {
    "Minimum": (arr)=>Math.min(...arr),
    "Product": (arr)=>arr.reduce((acc, curr) => acc * curr, 1),
    "Luka": (arr)=>arr.reduce((acc, curr)=>Math.max(0,acc+curr-1),1),
};

TNorm.prototype = Object.assign(Object.create(NormBase.prototype), {

    getNorms: function(){
        return TNorm.Norms;
    }

});

function init(red)
{
    RED = red;
    RED.nodes.registerType("T-Norm", TNorm, {
        settings: {
            tNormKinds: {
                value: Object.keys(TNorm.Norms),
                exportable: true
            }
        }
    });
}

module.exports = init;