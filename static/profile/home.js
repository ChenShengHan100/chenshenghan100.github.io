const copyNickname = document.querySelector(".copy-nickname");
const nickname = document.querySelector(".social-name");
const nicknameStatus = document.querySelector("#nickname-status");

copyNickname.hidden = false;
copyNickname.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(nickname.textContent.trim());
    copyNickname.textContent = "Copied";
    nicknameStatus.textContent = "Xiaohongshu nickname copied.";
  } catch {
    const selection = window.getSelection();
    const range = document.createRange();
    range.selectNodeContents(nickname);
    selection.removeAllRanges();
    selection.addRange(range);
    copyNickname.textContent = "Selected";
    nicknameStatus.textContent = "Nickname selected. Use your device’s copy command.";
  }
});
