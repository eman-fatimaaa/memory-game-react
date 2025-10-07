import React from "react";

export type ModalProps = {
  showModal: boolean;
  toggleModal: React.Dispatch<React.SetStateAction<boolean>>;
  onRestart: () => void;
  emoji?: string;
  moves?: number;
  matches?: number;
  mistakes?: number;
};

const ModalComp = ({
  showModal,
  toggleModal,
  onRestart,
  emoji = "🎉",
  moves = 0,
  matches = 0,
  mistakes = 0,
}: ModalProps) => {
  return (
    <section
      className={`final_result ${
        showModal ? "visible animate__animated animate__zoomIn" : "hidden"
      }`}
      onClick={() => toggleModal(false)}
      aria-hidden={!showModal}
      aria-label="Game summary"
    >
      <div
        className="final_container"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
      >
        <button onClick={() => toggleModal(false)} className="final_btn" aria-label="Close">
          ×
        </button>

        <h2>Final Score</h2>

        <div style={{ margin: "8px 0 2px" }}>
          <span className="final_icon animate__animated animate__bounceIn animate__delay-1s" aria-hidden>
            {emoji}
          </span>
        </div>

        <div className="final_score" style={{ marginTop: 8 }}>
          <div><strong>Moves:</strong> {moves}</div>
          <div><strong>Matches:</strong> {matches}</div>
          <div><strong>Mistakes:</strong> {mistakes}</div>
        </div>

        <div style={{ marginTop: 14, display: "flex", gap: 8, justifyContent: "center" }}>
          <button className="btn" onClick={() => toggleModal(false)}>Close</button>
          <button className="btn btn-primary" onClick={onRestart}>↻ Play again</button>
        </div>
      </div>
    </section>
  );
};

export default ModalComp;
