document.addEventListener("DOMContentLoaded", () => {
  const triggerBtn =
    document.querySelector("#open-booking-btn, .book-now-btn, [data-open-booking]") ||
    Array.from(document.querySelectorAll("a, button")).find((el) =>
      el.textContent.trim().toLowerCase().includes("book now")
    );

  const closeBtn = document.getElementById("close-booking-btn");
  const cancelBtn = document.getElementById("cancel-booking-btn");
  const modal = document.getElementById("booking-modal");
  const form = document.getElementById("navbar-booking-form");
  const statusBox = document.getElementById("booking-status");
  const checkInInput = document.getElementById("book-checkin");
  const checkOutInput = document.getElementById("book-checkout");

  if (!triggerBtn || !closeBtn || !cancelBtn || !modal || !form || !statusBox) {
    return;
  }

  if (triggerBtn.tagName === "A") {
    triggerBtn.removeAttribute("target");
  }

  const openModal = (event) => {
    if (event) {
      event.preventDefault();
    }
    statusBox.hidden = true;
    statusBox.textContent = "";
    modal.classList.add("is-open");
    document.getElementById("book-name")?.focus();
  };

  const closeModal = () => {
    modal.classList.remove("is-open");
    triggerBtn.focus();
  };

  triggerBtn.addEventListener("click", openModal);
  closeBtn.addEventListener("click", closeModal);
  cancelBtn.addEventListener("click", closeModal);

  modal.addEventListener("click", (event) => {
    if (event.target === modal) {
      closeModal();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && modal.classList.contains("is-open")) {
      closeModal();
    }
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    if (checkInInput?.value && checkOutInput?.value && checkOutInput.value < checkInInput.value) {
      statusBox.textContent = "Check-out date must be on or after the check-in date.";
      statusBox.hidden = false;
      return;
    }

    const guestName = document.getElementById("book-name")?.value.trim() || "Guest";
    const roomLabel = document.getElementById("book-room")?.selectedOptions[0]?.text || "Room";
    statusBox.textContent = `Booking request noted for ${guestName} (${roomLabel}). Our front desk will confirm shortly.`;
    statusBox.hidden = false;
    form.reset();
  });
});