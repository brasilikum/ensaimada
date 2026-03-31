import { Ok, Error } from "./gleam.mjs";

// Decoder for touchmove: finds the sortable item under the finger
// Returns Ok(#(container_id, index)) or Error(Nil)
export function decodeTouchTarget(event) {
  const touch = event.touches?.[0];
  if (!touch) return new Error(undefined);

  // Hide the dragged element so elementFromPoint sees through it
  const dragging = document.querySelector(".sortable-dragging");
  if (dragging) dragging.style.pointerEvents = "none";

  const el = document.elementFromPoint(touch.clientX, touch.clientY);

  if (dragging) dragging.style.pointerEvents = "";

  const item = el?.closest?.("[data-item-id]");
  if (!item) return new Error(undefined);

  const container = item.closest("[id]");
  if (!container) return new Error(undefined);

  const index = parseInt(item.dataset.index, 10);
  if (isNaN(index)) return new Error(undefined);

  return new Ok([container.id, index]);
}
