export function toast(message: string) {
  window.dispatchEvent(new CustomEvent<string>("app:toast", { detail: message }));
}

export async function copyText(text: string, label?: string, silent = false) {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
    } catch {
      /* clipboard unavailable */
    }
    ta.remove();
  }
  if (silent) return;
  toast(label ? `${label} copied — ${text}` : `Copied "${text}"`);
}
