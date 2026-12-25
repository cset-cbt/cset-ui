/** Drag a card sideways to dismiss it. `direction` is 1 (right), -1 (left) or 0 (either). */
export declare function createSwipe(direction: () => 1 | -1 | 0, dismiss: () => void): {
    readonly x: number;
    readonly dragging: boolean;
    readonly flung: boolean;
    down(event: PointerEvent): void;
    move(event: PointerEvent): void;
    up(): void;
};
