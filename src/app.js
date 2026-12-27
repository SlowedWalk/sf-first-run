const tabs = document.querySelector("[role=tablist]");
const editor = document.querySelector("textarea");
const documents = [{ name: "Untitled 1", text: "" }];
let current = 0;

function show(index) {
  current = index;
  editor.value = documents[index].text;
  tabs.replaceChildren(
    ...documents.map(({ name }, i) => {
      const tab = document.createElement("button");
      tab.role = "tab";
      tab.ariaSelected = String(i === index);
      tab.textContent = name;
      tab.onclick = () => show(i);
      return tab;
    }),
  );
}

function newFile() {
  documents.push({ name: "Untitled " + (documents.length + 1), text: "" });
  show(documents.length - 1);
  editor.focus();
}

editor.addEventListener("input", () => {
  documents[current].text = editor.value;
});
document.addEventListener("keydown", (event) => {
  if (!event.altKey || event.code !== "KeyN") return;
  event.preventDefault();
  newFile();
});
show(0);
