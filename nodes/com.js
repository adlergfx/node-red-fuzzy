const Polygon = require("../core/Polygon");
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

    fromMaximum: function(cp){
        const threshold = 0.001;
        const method = this.cfg.method;

        const sorted = cp.toSorted((a,b)=>b.y-a.y);

        if (method === "max") return sorted[0].x;
        const high = sorted[0].y;
        const maxima = sorted.filter((v)=>Math.abs(v.y-high) < threshold);

        if (method === "mom") return maxima.reduce((acc, curr)=>acc.x + curr.x, 0) / maxima.length;

        const xval = maxima.map((v)=>v.x).sort();
        if (method === "fom") return xval[0];

        // if method == "lom"
        return xval[xval.length-1];
    },

    getCenterOfMass: function(cp){

        const center = [];
        let totalArea = 0;
        for (let i = 0; i < cp.length-1; i++) {

            const p0 = cp[i];
            const p1 = cp[i+1];

            const yMin = Math.min(p0.y, p1.y);
            const dy = Math.abs(p1.y - p0.y);
            const dx = Math.abs(p1.x - p0.x);
            const area = dx * yMin + (dx * dy) * 0.5;   // Trapezfläche
            center.push(area * 0.5 * (p1.x + p0.x));    // 0.5 to take the mid. y is only relevant for area
            totalArea += area;
        }

        return center.reduce((acc, curr)=>acc + curr, 0) / totalArea;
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

        let p = new Polygon();
        Object.values(this.values).forEach((v)=>p.addSeries(v));
        const cp = p.flat();

        if ((this.cfg.topic || "").length > 0) msg.topic = this.cfg.topic;

        switch (this.cfg.method)
        {
            case "max":
            case "mom":
            case "fom":
            case "lom": msg.payload = this.fromMaximum(cp); break;
            case "com": msg.payload = this.getCenterOfMass(cp); break;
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