import Vec = require("./vec");

class Edge {

    public p0: Vec;
    public p1: Vec;

    public constructor(p0: Vec, p1: Vec) {
        this.p0 = p0;
        this.p1 = p1;
    }

    public cut(y: number): Vec | null
    {
        if (Math.sign(this.p0.y - y) === Math.sign(this.p1.y - y)) return null;

        const m = (this.p1.y - this.p0.y) / (this.p1.x - this.p0.x);
        const y0 = y - this.p0.y;
        const dx = y0 / m;

        return new Vec(this.p0.x + dx, y);
    }

    public get direction(): Vec
    {
        return Vec.Sub(this.p1, this.p0);
    }

    /** Position of the intersection along this edge (0..1), or null if the edges do not cross */
    public intersect(e: Edge): number | null
    {
        const e0 = Vec.Sub(this.p1, this.p0);
        const e1 = Vec.Sub(e.p1, e.p0);
        const s = Vec.Sub(e.p0, this.p0);

        const rx = e0.x, ry = e0.y;
        const sx = e1.x, sy = e1.y;
        const wx = s.x, wy = s.y;

        const d = rx * sy - ry * sx;

        // Parallel or collinear (relative tolerance, independent of edge length)
        const eps = 1e-12;
        if (Math.abs(d) <= eps * Math.hypot(rx, ry) * Math.hypot(sx, sy)) return null;

        const t = (wx * sy - wy * sx) / d;
        const u = (wx * ry - wy * rx) / d;

        // Lines cross, but outside at least one of the edges
        if (t < 0 || t > 1 || u < 0 || u > 1) return null;

        return t;
    }

    public lerp(t: number): Vec
    {
        const dx = this.p1.x - this.p0.x;
        const dy = this.p1.y - this.p0.y;
        return new Vec(this.p0.x + t * dx, this.p0.y + t * dy);
    }

}

export = Edge;
