import { cp, mkdir, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const destination = join(root, "artifacts");
await mkdir(destination, { recursive: true });

for (const name of ["@lorelum/lumen-ui", "lumen-ui"]) {
  const staging = await mkdtemp(join(tmpdir(), "lumen-ui-pack-"));
  try {
    const source = join(root, "packages/ui");
    const manifest = JSON.parse(await readFile(join(source, "package.json"), "utf8"));
    const { scripts: _scripts, devDependencies: _dev, ...metadata } = manifest;
    await writeFile(
      join(staging, "package.json"),
      JSON.stringify({ ...metadata, name }, null, 2) + "\n",
    );
    for (const file of ["dist", "registry", "README.md", "THIRD_PARTY_NOTICES.md"]) {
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
    if (result.exitCode !== 0) throw new Error(`${name} 打包失败`);
  } finally {
    await rm(staging, { recursive: true, force: true });
  }
}
