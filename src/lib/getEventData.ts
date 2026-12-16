import raw from "../data/event.json";
import type { EventData } from "./types";

/**
 * Single data access point for the whole site.
 * Swap the body for a fetch from a Google Sheet, CMS or API later.
 * The UI only depends on this function and the EventData shape.
 */
export async function getEventData(): Promise<EventData> {
  return raw as unknown as EventData;
}
