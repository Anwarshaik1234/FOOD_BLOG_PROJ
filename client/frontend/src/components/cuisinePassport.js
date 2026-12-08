const EXPLORED_CUISINES_KEY = "svaadisht:explored-cuisines";

export function getExploredCuisineNames() {
    const storedNames = window.localStorage.getItem(EXPLORED_CUISINES_KEY);

    if (!storedNames) {
        return [];
    }

    const parsedNames = JSON.parse(storedNames);
    if (!Array.isArray(parsedNames) || !parsedNames.every((name) => typeof name === "string")) {
        throw new Error("Stored cuisine passport data is invalid.");
    }

    return [...new Set(parsedNames)];
}

export function setExploredCuisineNames(names) {
    window.localStorage.setItem(EXPLORED_CUISINES_KEY, JSON.stringify([...new Set(names)]));
}
