export function setData(options = {}) {
    const target = options.target;
    const key = options.key;
    const value = options.value;

    typeof target === "string"
        ? document.querySelector(target).dataset[key] = value
        : target.dataset[key] = value
}