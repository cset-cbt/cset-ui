/** Drag a card sideways to dismiss it. `direction` is 1 (right), -1 (left) or 0 (either). */
export function createSwipe(direction, dismiss) {
    let x = $state(0);
    let dragging = $state(false);
    let flung = $state(false);
    let origin = { x: 0, at: 0 };
    return {
        get x() {
            return x;
        },
        get dragging() {
            return dragging;
        },
        get flung() {
            return flung;
        },
        down(event) {
            if (event.button !== 0 || (event.target instanceof Element && event.target.closest('button')))
                return;
            origin = { x: event.clientX, at: Date.now() };
            dragging = true;
            if (event.currentTarget instanceof HTMLElement)
                event.currentTarget.setPointerCapture(event.pointerId);
        },
        move(event) {
            if (!dragging)
                return;
            const distance = event.clientX - origin.x;
            // Pulling the wrong way meets resistance.
            x = distance * direction() < 0 ? distance * 0.15 : distance;
        },
        up() {
            if (!dragging)
                return;
            dragging = false;
            const fast = Math.abs(x) / Math.max(1, Date.now() - origin.at) > 0.5 && Math.abs(x) > 24;
            if (x * direction() >= 0 && (Math.abs(x) > 110 || fast)) {
                flung = true;
                x = Math.sign(x) * 440;
                setTimeout(dismiss, 190);
            }
            else {
                x = 0;
            }
        }
    };
}
