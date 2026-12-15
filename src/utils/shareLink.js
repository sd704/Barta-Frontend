// Absolute address of a path on the site the user is on, e.g. https://www.barta.app/journal/music-platform
export const siteUrl = (path) => `${window.location.origin}${path}`;

// Copies text to the clipboard, true when it worked. Falls back to a hidden textarea where the async clipboard API
// isn't available (plain http, older browsers)
export const copyText = async (text) => {
    try {
        if (navigator.clipboard?.writeText) {
            await navigator.clipboard.writeText(text);
            return true;
        }
    } catch { /* blocked: try the fallback */ }

    const field = document.createElement("textarea");
    field.value = text;
    field.setAttribute("readonly", "");
    field.style.cssText = "position:fixed;top:0;left:0;opacity:0;pointer-events:none";
    document.body.appendChild(field);
    field.select();
    let ok = false;
    try { ok = document.execCommand("copy"); } catch { /* nothing more to try */ }
    field.remove();
    return ok;
};

// Copies the full address of `path` and tells the user with a toast (triggerToast comes from useToast)
export const copyLink = async (triggerToast, path, message) => {
    const ok = await copyText(siteUrl(path));
    triggerToast({ showPfp: false, text: ok ? message : "Couldn't copy the link." }, 2500);
};
