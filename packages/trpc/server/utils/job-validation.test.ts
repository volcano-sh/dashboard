import { describe, expect, it } from "vitest";
import { validateJobManifest } from "./job-validation";
import { validateJobManifest as validateWebJob } from "../../../../apps/web/src/lib/job-validation";

describe.each([
    ["API", validateJobManifest],
    ["web", validateWebJob],
] as const)("%s job volume validation", (_, validate) => {
    it.each(["   ", 42, true, {}])("rejects an invalid mount path %j", (mountPath) => {
        const volume = { mountPath, volumeClaimName: "data" };
        expect(validate({ spec: { volumes: [volume] } })).toBe(
            "spec.volumes[0]: mountPath is required"
        );
        expect(validate({ spec: { tasks: [{}, { volumes: [volume] }] } })).toBe(
            "spec.tasks[1].volumes[0]: mountPath is required"
        );
    });

    it("accepts a path with spaces and an inline claim", () => {
        const volume = { mountPath: "/var/job data", volumeClaim: { spec: {} } };
        expect(validate({ spec: { volumes: [volume] } })).toBeNull();
    });
});
