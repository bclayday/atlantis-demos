import { NextResponse } from 'next/server';
import { promises as fs } from 'node:fs';
import path from 'node:path';

export function bookingHandler(appSlug: string) {
  return async function POST(request: Request) {
    try {
      const data = await request.json();
      if (!data.name || !data.phone || !data.service || !data.preferredTime) return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
      const cwd = process.cwd();
      const appDir = path.basename(cwd) === appSlug ? cwd : path.join(cwd, 'apps', appSlug);
      const file = path.join(appDir, 'data', 'bookings.json');
      await fs.mkdir(path.dirname(file), { recursive: true });
      let bookings: unknown[] = [];
      try { bookings = JSON.parse(await fs.readFile(file, 'utf8')); } catch { /* first booking */ }
      bookings.push({ id: crypto.randomUUID(), ...data, createdAt: new Date().toISOString() });
      await fs.writeFile(file, JSON.stringify(bookings, null, 2));
      console.log(`[${appSlug}] New booking`, data);
      return NextResponse.json({ ok: true });
    } catch { return NextResponse.json({ error: 'Unable to save booking' }, { status: 500 }); }
  };
}
