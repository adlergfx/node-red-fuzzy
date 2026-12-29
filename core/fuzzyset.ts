abstract class FuzzySet {

    protected controlPoints: number[] = [];

    public constructor() {

    }

    public abstract fuzzyfy(x: number): number;

    public not(x: number): number
    {
        return 1.0 - x;
    }

}

export = FuzzySet;
