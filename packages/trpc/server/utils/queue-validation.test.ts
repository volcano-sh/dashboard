import { describe, expect, it } from "vitest";
import { validateQueueManifestSpec } from "./queue-validation";

describe("queue CPU quantities", () => {
    it("treats m as milli and M as mega", () => {
        expect(validateQueueManifestSpec({
            capability: { cpu: "0.5" },
            deserved: { cpu: "500m" },
        })).toBeNull();
        expect(validateQueueManifestSpec({
            capability: { cpu: "2" },
            deserved: { cpu: "1M" },
        })).toContain("Deserved CPU");
        expect(validateQueueManifestSpec({
            guarantee: { resource: { cpu: "1000000" } },
            deserved: { cpu: "1M" },
        })).toBeNull();
    });
});
