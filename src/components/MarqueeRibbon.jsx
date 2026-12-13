import React from "react";

export default function MarqueeRibbon() {
  return (
    <div className="ticker" aria-label="Create. Share. Connect.">
      <div className="ticker-track" aria-hidden="true">
        {Array.from({ length: 4 }, (_, index) => (
          <span key={index}>
            CREATE <b>✳</b> SHARE <b>✳</b> CONNECT <b>✳</b> KEEP IT CLOSE{" "}
            <b>✳</b>
          </span>
        ))}
      </div>
    </div>
  );
}
