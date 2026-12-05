import { cp, mkdir, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const destination = join(root, "artifacts");
await mkdir(destination, { recursive: true });

const license = join(root, "LICENSE");
const hasLicense = await Bun.file(license).exists();

for (const directory of ["ui", "tool-presets"]) {
  const staging = await mkdtemp(join(tmpdir(), "lumen-ui-pack-"));
  try {
    const source = join(root, "packages", directory);
    const manifest = JSON.parse(await readFile(join(source, "package.json"), "utf8"));
    const { scripts: _scripts, devDependencies: _dev, ...metadata } = manifest;
    await writeFile(join(staging, "package.json"), JSON.stringify(metadata, null, 2) + "\n");
    if (hasLicense) await cp(license, join(staging, "LICENSE"));
    for (const file of manifest.files as string[]) {
      await cp(join(source, file), join(staging, file), { recursive: true });
    }
    const result = Bun.spawnSync(
      ["npm", "pack", "--ignore-scripts", "--pack-destination", destination],
      {
        cwd: staging,
        stdout: "inherit",
        stderr: "inherit",
      },
    );
    if (result.exitCode !== 0) throw new Error(`${manifest.name} 打包失败`);
  } finally {
    await rm(staging, { recursive: true, force: true });
  }
}
