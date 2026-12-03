import { getDatabase } from "./shared.js"

// Selected columns and extra filter per grid type
const typeConfig = {
    simp: { columns: "char",       filter: "" },
    trad: { columns: "char, trad", filter: "AND trad IS NOT NULL AND TRIM(trad) != ''" },
    sub:  { columns: "char, sub",  filter: "AND sub IS NOT NULL AND TRIM(sub) != ''" },
};

/**
 * Builds the SQL query for a grid type and a set of levels.
 *
 * The query selects the columns needed by the given type, restricts rows to
 * the given levels using one bound `?` placeholder per level, and orders by
 * rowid so results keep their insertion order. For "trad" and "sub", rows
 * whose alternate column is NULL or blank are excluded.
 *
 * @param {"simp"|"trad"|"sub"} type - Grid type; selects the columns and null filter from `typeConfig`.
 * @param {number} levelCount - Number of levels to match. Determines how many `?` placeholders the `IN (...)` clause contains.
 * @returns {string} SQL string, to be executed with an array of `levelCount` level values as bound parameters.
 */
function buildQuery(type, levelCount) {
    const { columns, filter } = typeConfig[type];
    const placeholders = Array(levelCount).fill("?").join(", ");
    return `SELECT ${columns} FROM toyo_chars
            WHERE level IN (${placeholders}) ${filter}
            ORDER BY rowid`;
}

/**
 * Loads the rows for a grid type across one or more levels.
 *
 * Runs a single query covering all the given levels, in rowid order. The
 * database is fetched and opened on first use.
 *
 * @param {"simp"|"trad"|"sub"} type - Grid type; determines the columns returned.
 * @param {number[]} levels - Integer levels to include, as produced by `parseLevels`.
 * @returns {Promise<Array<Array<string>>>} Rows as arrays: `[char]` for "simp", `[char, trad]` for "trad", `[char, sub]` for "sub".
 */
async function loadRows(type, levels) {
    const db = await getDatabase("toyo.db");
    const result = db.exec(buildQuery(type, levels.length), levels);
    return result.length ? result[0].values : [];
}

// "1,2" -> [1, 2]
function parseLevels(str) {
    return (str || "")
        .split(",")
        .map(s => parseInt(s.trim(), 10))
        .filter(Number.isInteger);
}

async function loadAllCharGrids() {
    const grids = document.querySelectorAll(".char-grid");

    for (const grid of grids) {
        const levels = parseLevels(grid.dataset.lvl);
        const type = grid.dataset.type;

        switch (type) {
            case "trad":
                renderPairsGrid(grid, await loadRows("trad", levels));
                break;
            case "sub":
                renderPairsGrid(grid, await loadRows("sub", levels));
                break;
            default:
                renderSimplifiedGrid(grid, (await loadRows("simp", levels)).map(r => r[0]));
                break;
        }
    }
}

// data expects 1D array of strings
function renderSimplifiedGrid(container, data) {
    const chars = data;

    container.innerHTML = chars
        .map(c => `<div class="char">${c}</div>`)
        .join("");
}

// data expects 2D array, each sub-array of len >= 2
function renderPairsGrid(container, data) {
    const pairs = data;

    container.innerHTML = pairs
        .map(p => 
            `<div class="char">
                <span>${p[0]}</span>&thinsp;<span style="font-size:20px">${p[1]}</span>
            </div>`
        )
        .join("");
}

loadAllCharGrids();