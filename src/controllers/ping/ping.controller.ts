import ping from "ping";

export class PingController {
  private ips: string[];

  constructor(ips: string[]) {
    this.ips = ips;
  }

  async run() {
    const results = [];

    for (const ip of this.ips) {
      const res = await ping.promise.probe(ip);
      results.push({
        ip,
        alive: res.alive,
        time: res.time,
      });
    }

    return results;
  }
}
