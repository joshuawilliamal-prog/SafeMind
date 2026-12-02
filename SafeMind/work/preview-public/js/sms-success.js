import React from "react";
import { createRoot } from "react-dom/client";
import UseAnimations from "react-useanimations";
import check from "react-useanimations/lib/check";

function SuccessCheck() {
    const wrapperRef = React.useRef(null);

    React.useEffect(() => {
        const frame = requestAnimationFrame(() => {
            wrapperRef.current?.querySelector(".sms-success-icon")?.click();
        });

        return () => cancelAnimationFrame(frame);
    }, []);

    return React.createElement(
        "div",
        { ref: wrapperRef, className: "sms-check-root" },
        React.createElement(UseAnimations, {
            animation: check,
            interaction: "click-replay",
            size: 72,
            strokeColor: "#32875a",
            className: "sms-success-icon",
            "aria-hidden": true
        })
    );
}

export function mountSuccessAnimation(container) {
    const root = createRoot(container);
    root.render(React.createElement(SuccessCheck));
}
