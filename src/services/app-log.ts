/** Dev console trail. Shown in the Metro terminal. */
export function appLog(event: string, detail?: unknown) {
  const time = new Date().toLocaleTimeString('en-IN', { hour12: false });
  if (detail === undefined) {
    console.log(`[TokenDisplay ${time}] ${event}`);
    return;
  }
  console.log(`[TokenDisplay ${time}] ${event}`, detail);
}
