interface Rgba {
    r: number;
    g: number;
    b: number;
    a?: number;
}
export declare function textToRgb(str: string): Rgba;
export declare function changeAlpha(color: string, alpha: number): string;
export {};
