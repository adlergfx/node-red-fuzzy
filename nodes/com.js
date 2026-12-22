const {PLF, Vec} = require("../core/plf");
let RED = undefined;

function CoM(config)
{
    RED.nodes.createNode(this, config);
    this.cfg = config;
    this.values = {};
    this.queue = [];
    this.on("input", this.onMessage);
}

CoM.prototype = {

    isValid: function(cp){
        if (!Array.isArray(cp)) return false;
        return cp.every((e)=>e.x !== undefined && e.y !== undefined);
    },

    fromMaximum: function(plf){
        const threshold = 0.001;
        const method = this.cfg.method;
        const maxima = plf.getMaxima();

        if (maxima.length === 0) return new Vec();
        const y = maxima[0].y;

        //if (method === "max") return maxima[0].x;
        if (method === "mom") return new Vec(maxima.reduce((acc, curr)=>acc + curr.x, 0) / maxima.length, y);

        const xval = maxima.map((v)=>v.x).sort();
        if (method === "fom") return new Vec(xval[0],y);

        // lom
        return new Vec(xval[xval.length-1],y);
    },

    getCenterOfMass: function(plf){

        const center = [];
        const eps = 0.0001;
        let totalArea = 0;
        for (let e of plf.getEdges())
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

        return Vec.Mul(center.reduce((acc, curr)=>Vec.Add(acc, curr), new Vec()), 1.0/totalArea);
    },

    onMessage: function(msg)
    {
        if (!this.isValid(msg.payload)) return;

        if (this.values[msg.topic] === undefined) {
            this.queue.push(msg.topic);
            while (this.queue.length > this.cfg.count)
            {
                const old = this.queue.shift();
                delete this.values[old];
            }
        }
        this.values[msg.topic] = msg.payload;
        if (this.queue.length < this.cfg.count) return;

        const plfs = Object.values(this.values).map((v)=>new PLF().add(...v));
        const plf = plfs.reduce((acc, curr)=>acc.union(curr), new PLF());

        if ((this.cfg.topic || "").length > 0) msg.topic = this.cfg.topic;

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

function init(red)
{
    RED = red;
    RED.nodes.registerType("CoM", CoM);
}

module.exports = init;