import * as fs from "node:fs";
import * as path from "node:path";

export class Template {
  public static load(name: string): Template {
    const fileName = path.join(import.meta.dirname, `assets/${name}.template`);
    const content = fs.readFileSync(fileName, { encoding: "utf-8" });
    return new Template(name, content);
  }

  public readonly name: string;
  private readonly content: string;

  private constructor(name: string, content: string) {
    this.name = name;
    this.content = content;
  }

  public applyOverlay(overlay: string): string {
    // skip compute if overlay is empty
    if (overlay.length == 0) return this.content;

    let counter = 0;

    return this.content
      .split("") // explode content string into characters
      .map((c) => {
        // if a character is whitespace, skip it
        if (c.match(/\s/)) return c;
        // otherwise, index into the overlay
        else return overlay.charAt(counter++ % overlay.length);
      })
      .join(""); // rejoin string
  }
}
