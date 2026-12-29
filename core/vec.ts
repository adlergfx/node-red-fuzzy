class Vec {

    public x: number;
    public y: number;

    public constructor(x: number = 0, y: number = 0) {
        this.x = x;
        this.y = y;
    }

    public static Sub(a: Vec, b: Vec): Vec
    {
        return new Vec(a.x - b.x, a.y - b.y);
    }

    public static Dot(a: Vec, b: Vec): number
    {
        return a.x * b.x + a.y * b.y;
    }

    public static Add(a: Vec, b: Vec): Vec
    {
        return new Vec(a.x + b.x, a.y + b.y);
    }

    public static Mul(a: Vec, s: number): Vec
    {
        return new Vec(a.x * s, a.y * s);
    }

    public length(): number
    {
        return Math.sqrt(Vec.Dot(this, this));
    }

    public copy(): Vec
    {
        return new Vec(this.x, this.y);
    }

}

export = Vec;
