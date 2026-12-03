import { TRAD_CHAR_LIST } from "./assets/data/xn-trad.js"
import { VARIANT_FORMS } from "./assets/data/variants.js"
import sqlJs from "https://cdn.jsdelivr.net/npm/sql.js@1.17.0/+esm"

// input checkString (str), convert based on conv_key (int)
export function outputConvert(checkString, conv_key, delimiter = "") {
	const MAX_STRING_SIZE = 15;
	var output = "";
	while (checkString.length > 0)
	{
		for (let i = checkString.length; i > 0; i--)
		{
			var fragment = checkString.substring(0, i);
			if (fragment.length > MAX_STRING_SIZE)   continue;
			var alteredFragment = replaceWithKeys(fragment, VARIANT_FORMS);
			if (alteredFragment in TRAD_CHAR_LIST && conv_key > -1 && conv_key < TRAD_CHAR_LIST[alteredFragment].length)
			{
				output += TRAD_CHAR_LIST[alteredFragment][conv_key] + delimiter;
				checkString = checkString.substring(i);
				break;
			}
			else if (alteredFragment in TRAD_CHAR_LIST || !(alteredFragment in TRAD_CHAR_LIST) && i == 1)
			{
				if (conv_key == -1)	// use the variant form if Traditional mode enabled
					output += fragment + delimiter;
				else	// convert to standard form otherwise
					output += alteredFragment + delimiter;
				checkString = checkString.substring(i);
				break;
			}
		}
	}
	return output;
}

// input inString (str), replace all variant forms with keys that exist in mapping (Object)
export function replaceWithKeys(inString, mapping) {
	var output = "";
	for (let i = 0; i < inString.length; i++)
	{
		let upped = inString[i].toUpperCase();
		let normed = inString[i].normalize("NFD");
		if (inString[i] in mapping)
			output += mapping[inString[i]];
		else if (upped in mapping)
			output += mapping[upped].toLowerCase();
		else if (normed[0] in mapping)
			output += (mapping[normed[0]] + replaceWithKeys(normed.substring(1), mapping)).normalize("NFC");
		else if (normed[0].toUpperCase() in mapping)
			output += (mapping[normed[0].toUpperCase()] + normed.substring(1)).normalize("NFC").toLowerCase();
		else
			output += inString[i];
	}
	return output;
}

// input file (path str), load a database file as array excluding a header line
export async function loadCharactersFromFile(file) {
    const response = await fetch(file);
    const text = await response.text();
    return text.split("\n").slice(1);
}

let dbPromise = null;

// input dbName (str), fetch the database file once and open it with sql.js
export function getDatabase(dbName) {
    if (!dbPromise) {
        dbPromise = (async () => {
            const vercelUrl = "https://vercel-backend-kappa-lovat.vercel.app/api/db";

            const [SQL, response] = await Promise.all([
                sqlJs({
                    locateFile: file => `https://cdn.jsdelivr.net/npm/sql.js@1.17.0/dist/${file}`
                }),
                fetch(vercelUrl, {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ dbName }),
                })
            ]);

            if (!response.ok) {
                throw new Error(`Failed to fetch database: ${response.status}`);
            }

            const buffer = await response.arrayBuffer();
            return new SQL.Database(new Uint8Array(buffer));
        })().catch(err => {
            dbPromise = null;
            throw err;
        });
    }
    return dbPromise;
}

// input checkString (str), convert characters one-by-one based on matchedCols (arr[str]) / convertToCols (arr[str])
export async function outputConvertCharData(checkString, matchCols, convertToCols) {
	var output = "";
    for (const char of checkString)
    {
        const db = await getDatabase("toyo.db");
        const whereClause = matchCols.map(col => `${col} LIKE ? ESCAPE '\\'`).join(" OR ");
        const escapeLike = char.replace(/[\\%_]/g, "\\$&"); // prevent wildcard escape characters from matching
        const params = matchCols.map(() => `%${escapeLike}%`);
        const result = db.exec(`SELECT ${convertToCols.join(", ")} FROM toyo_chars WHERE ${whereClause}`, params);

        const row = result[0]?.values[0];
        if (row) {
            const subIndex = convertToCols.indexOf("sub");
            const tradIndex = convertToCols.indexOf("trad");

            if (row[subIndex] === "-") {
                // return the traditional character if substituted
                output += row[tradIndex];
            } else {
                // checked left-to-right
                output += row.find(value => value != null) ?? char;
            }
        } else {
            // return the input if it doesn't match
            output += char;
        }
    }
	return output;
}
