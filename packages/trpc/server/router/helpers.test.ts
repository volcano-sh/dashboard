import { describe, expect, it, vi } from "vitest";
import { fetchJobs } from "./helpers";
import { k8sApi } from "../utils/k8s";

vi.mock("../utils/k8s", () => ({
    k8sApi: { listClusterCustomObject: vi.fn() },
    k8sCoreApi: {},
}));

describe("fetchJobs", () => {
    it("uses the first chunk's total on later pages without recounting", async () => {
        const list = vi.mocked(k8sApi.listClusterCustomObject);
        list.mockResolvedValue({
            items: ["first", "second"],
            metadata: { remainingItemCount: 3 },
        });

        const page = await fetchJobs(2, 1);

        expect(page.items).toEqual(["second"]);
        expect(page.total).toBe(5);
        expect(list).toHaveBeenCalledTimes(1);
    });
});
