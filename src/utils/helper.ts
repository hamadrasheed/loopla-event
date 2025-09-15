import { EventItemI, SortBy } from "@/src/types/events";

import { promises as fs } from "fs";
import path from "path";

export function sortEvents(items: EventItemI[], sortBy: SortBy): EventItemI[] {
    return [...items].sort((a, b) => {
        if (sortBy === "date") {
            return new Date(a.date).getTime() - new Date(b.date).getTime();
        }
        return a.title.length - b.title.length; // "title" => title length
    });
}

export async function readJson<T>(filePath: string, fallback: T): Promise<T> {
    try {
        const data = await fs.readFile(filePath, "utf-8");
        return JSON.parse(data) as T;
    } catch {
        return fallback;
    }
}

export async function writeJsonAtomic<T>(filePath: string, data: T) {
    try {

        const dir = path.dirname(filePath);
        const tmp = path.join(dir, `.${path.basename(filePath)}.tmp`);
        await fs.writeFile(tmp, JSON.stringify(data, null, 2), "utf-8");
        await fs.rename(tmp, filePath);

    } catch (error) {
        throw error;
    }
}
