import { afterEach, mock } from "bun:test";
import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

delete process.env.FORCE_COLOR;
process.env.NO_COLOR = "1";

const TEST_HOME = mkdtempSync(join(tmpdir(), "weather-cli-test-"));
process.env.XDG_CONFIG_HOME = TEST_HOME;

afterEach(() => {
  mock.restore();
});