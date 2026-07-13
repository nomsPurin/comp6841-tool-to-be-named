export function detectBrowser() {
    const userAgent = navigator.userAgent

    return {
        label: "Browser",
        value: userAgent
    }
}