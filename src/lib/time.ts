/** Current weekday and minutes in Barcelona (Europe/Madrid), for client scripts */
import { site } from '../config/site';

export function madridNow() {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: site.business.timeZone,
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(new Date());
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? '';
  const dow = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(get('weekday'));
  return { dow, minutes: Number(get('hour')) * 60 + Number(get('minute')) };
}

/** Date object for "today" in Barcelona (local midnight-agnostic) */
export function madridToday() {
  return new Date(new Date().toLocaleString('en-US', { timeZone: site.business.timeZone }));
}
