import path from "path";
import { EventItemI } from "@/src/types/events";
import { readJson, writeJsonAtomic } from "@/src/utils/helper";

const filePath = path.join(process.cwd(), "src", "data", "events.json");

export const EventsFileRepo = {
  async list(): Promise<EventItemI[]> {
    return readJson<EventItemI[]>(filePath, []);
  },
  async saveAll(all: EventItemI[]): Promise<void> {
    await writeJsonAtomic(filePath, all);
  },
};
