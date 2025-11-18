function showNote(element, text) {
  const noteBox = document.getElementById("note-box");
  noteBox.style.display = "block";
  noteBox.textContent = text;

  // Scroll into view on mobile for better visibility
  element.scrollIntoView({ behavior: "smooth", block: "center" });
}