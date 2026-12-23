import { afterEach, describe, expect, it, vi } from "vitest";
import {
    getSchedulerConfigKey,
    getSchedulerConfigMapName,
    getSchedulerConfigMapNamespace,
} from "./scheduler-env";

describe("scheduler ConfigMap settings", () => {
    afterEach(() => {
        vi.unstubAllEnvs();
    });

    it.each([undefined, "", "  "])("uses the documented defaults for %j", (value) => {
        vi.stubEnv("VOLCANO_SCHEDULER_CONFIGMAP_NAMESPACE", value);
        vi.stubEnv("VOLCANO_SCHEDULER_CONFIGMAP_NAME", value);
        vi.stubEnv("VOLCANO_SCHEDULER_CONFIG_KEY", value);

        expect(getSchedulerConfigMapNamespace()).toBe("volcano-system");
        expect(getSchedulerConfigMapName()).toBe("volcano-scheduler-configmap");
        expect(getSchedulerConfigKey()).toBe("volcano-scheduler.conf");
    });

    it("trims independent overrides and falls back only for blank settings", () => {
        vi.stubEnv("VOLCANO_SCHEDULER_CONFIGMAP_NAMESPACE", " team-a ");
        vi.stubEnv("VOLCANO_SCHEDULER_CONFIGMAP_NAME", " scheduler-custom ");
        vi.stubEnv("VOLCANO_SCHEDULER_CONFIG_KEY", " scheduler.yaml ");

        expect(getSchedulerConfigMapNamespace()).toBe("team-a");
        expect(getSchedulerConfigMapName()).toBe("scheduler-custom");
        expect(getSchedulerConfigKey()).toBe("scheduler.yaml");

        vi.stubEnv("VOLCANO_SCHEDULER_CONFIGMAP_NAME", " ");
        expect(getSchedulerConfigMapName()).toBe("volcano-scheduler-configmap");
        expect(getSchedulerConfigMapNamespace()).toBe("team-a");
        expect(getSchedulerConfigKey()).toBe("scheduler.yaml");
    });
});
