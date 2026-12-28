
const form = document.getElementById("urlForm");
const result = document.getElementById("result");
const message = document.getElementById("message");
const linkList = document.getElementById("linkList");

function showMessage(text) {
    message.textContent = text;
}

async function loadLinks() {
    try {
        const response = await fetch("/api/links");
        const links = await response.json();

        linkList.innerHTML = "";

        if (!response.ok) {
            throw new Error("Unable to load links");
        }

        if (links.length === 0) {
            linkList.innerHTML = "<p>No links created yet.</p>";
            return;
        }

        links.forEach(link => {
            const item = document.createElement("div");
            item.className = "link-item";

            const anchor = document.createElement("a");
            anchor.href = link.shortUrl;
            anchor.textContent = link.shortUrl;

            const original = document.createElement("p");
            original.textContent = link.originalUrl;

            const clicks = document.createElement("p");
            clicks.textContent = `Clicks: ${link.clicks}`;

            const copy = document.createElement("button");
            copy.textContent = "Copy Link";
            copy.style.marginTop = "12px";

            copy.addEventListener("click", async () => {
                try {
                    await navigator.clipboard.writeText(link.shortUrl);
                    copy.textContent = "Copied!";

                    setTimeout(() => {
                        copy.textContent = "Copy Link";
                    }, 1500);
                } catch {
                    showMessage("Unable to copy link.");
                }
            });

            item.append(anchor, original, clicks, copy);
            linkList.appendChild(item);
        });

    } catch {
        showMessage("Unable to load links. Please try again.");
    }
}

form.addEventListener("submit", async (e) => {
    e.preventDefault();

    showMessage("");
    result.innerHTML = "";

    const originalUrl = document.getElementById("originalUrl").value.trim();
    const customCode = document.getElementById("customCode").value.trim();

    try {
        const response = await fetch("/api/shorten", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ originalUrl, customCode })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "Unable to shorten URL");
        }

        const heading = document.createElement("p");
        heading.textContent = "Your shortened link is ready!";

        const anchor = document.createElement("a");
        anchor.href = data.shortUrl;
        anchor.textContent = data.shortUrl;

        const copy = document.createElement("button");
        copy.textContent = "Copy Link";
        copy.style.marginTop = "12px";

        copy.addEventListener("click", async () => {
            try {
                await navigator.clipboard.writeText(data.shortUrl);
                copy.textContent = "Copied!";

                setTimeout(() => {
                    copy.textContent = "Copy Link";
                }, 1500);
            } catch {
                showMessage("Unable to copy link.");
            }
        });

        result.append(heading, anchor, copy);

        form.reset();
        await loadLinks();

    } catch (err) {
        showMessage(err.message || "Something went wrong.");
    }
});

loadLinks();
