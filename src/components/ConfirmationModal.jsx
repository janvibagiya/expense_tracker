import "../styles/ConfirmationModal.css";

function ConfirmationModal({
  title = "Confirm Action",
  message,
  confirmText = "Confirm",
  cancleText = "Cancel",
  onConfirm,
  onCancel,
  theme = "light",
}) {
  return (
    <div className={`confirmation-overlay ${theme}`} onClick={onCancel}>
      <div
        className={`confirmation-modal ${theme}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="confirmation-title"
        onClick={(event) => event.stopPropagation()}
      >
        <h2 id="confirmation-title">{title}</h2>
        <p>{message}</p>

        <div className="confirmation-buttons">
          <button
            type="button"
            className="confirmation-cancle"
            onClick={onCancel}
          >
            {cancleText}
          </button>

          <button
            type="button"
            className="confirmation-delete"
            onClick={onConfirm}
          >
            {confirmText}
          </button>
        </div>
      </div>
    </div>
  );
}

export default ConfirmationModal;