import { v4 as uuid } from "uuid";
import { EventItemI, SortBy } from "@/src/types/events";
import { sortEvents } from "@/src/utils/helper";
import { EventsFileRepo } from "@/src/server/repositories/events.repo";
import { CreateEventSchema } from "@/src/schemas/events.schema";

export async function getEvents(sortBy: SortBy) {
  const list = await EventsFileRepo.list();
  return sortEvents(list, sortBy);
}

export async function createEvent(input: unknown) {
  const parsed = CreateEventSchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false as const, error: parsed.error.flatten() };
  }
  const data = parsed.data;
  const list = await EventsFileRepo.list();

  const newEvent: EventItemI = {
    id: uuid(),
    title: data.title,
    description: data.description,
    date: data.date,
    location: data.location,
  };

  await EventsFileRepo.saveAll([...list, newEvent]);
  return { ok: true as const, value: newEvent };
}
