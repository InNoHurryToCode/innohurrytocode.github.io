// ================================================================
// Constants
// ================================================================

const MONTHS: Record<string, string> =
{
    "January": "01",
    "February": "02",
    "March": "03",
    "April": "04",
    "May": "05",
    "June": "06",
    "July": "07",
    "August": "08",
    "September": "09",
    "October": "10",
    "November": "11",
    "December": "12"
};

// ================================================================
// DateParser
// ================================================================

export class DateParser
{
    constructor()
    {
    }

    parse(dateString: string): string
    {
        // "June 4, 2026" -> "2026-06-04"
        const parts = dateString.trim().split(" ");

        if (parts.length !== 3)
        {
            console.log(`Warning: could not parse date "${dateString}"`);
            return "";
        }

        const month = MONTHS[parts[0]] ?? "01";
        const day = parts[1].replace(",", "").padStart(2, "0");
        const year = parts[2];

        return `${year}-${month}-${day}`;
    }
}
