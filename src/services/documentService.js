export async function fetchDocument(body, action) {
    const url = `http://localhost:3000/api/v1/documents/${action === "send" ? "send" : "download"}/me`;
    const res = await fetch(url, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${body.accessToken}`,
        },
        body: JSON.stringify({ "mount": body.mount, "year": body.year }),
    });
    if (!res.ok) { throw new Error("Failed to generate document"); }

    const contentType = res.headers.get("Content-Type");

    if (contentType?.includes("application/pdf")) {
        const blob = await res.blob();
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `Desprendible de nomina mes de ${body.mount} del ${body.year}`;
        document.body.appendChild(a);
        a.click();
        a.remove();
        window.URL.revokeObjectURL(url);
    } else {
        await res.json();
    }
}

export async function uploadDocuments(files, body) {
    const formData = new FormData();
    files.forEach((file) => formData.append("files", file));
    formData.append("year", body.year);
    formData.append("mount", body.mount);
    const response = await fetch("http://localhost:3000/api/v1/documents/upload", {
        method: "POST",
        body: formData,
        headers: {
            "Authorization": `Bearer ${body.accessToken}`,
        },
    });
    const rta = await response.json()
    if (!response.ok) { throw new Error("Upload failed"); }
    return rta.message
}