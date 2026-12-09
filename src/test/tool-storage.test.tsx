import { act, renderHook, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { useStored } from "@/components/tools/useStored";

afterEach(() => { localStorage.clear(); vi.restoreAllMocks(); });

describe("standalone tool storage", () => {
  it("loads and saves tool data without touching workspace data", async () => {
    localStorage.setItem("studentos_v3_tasks", '["workspace task"]');
    localStorage.setItem("studentos_tools_planner", '["study task"]');
    const { result } = renderHook(() => useStored<string[]>("studentos_tools_planner", []));
    await waitFor(() => expect(result.current[0]).toEqual(["study task"]));
    act(() => result.current[1](["new study task"]));
    await waitFor(() => expect(localStorage.getItem("studentos_tools_planner")).toBe('["new study task"]'));
    expect(localStorage.getItem("studentos_v3_tasks")).toBe('["workspace task"]');
  });

  it("keeps controls usable when browser storage cannot save", () => {
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => { throw new Error("Storage full"); });
    const { result } = renderHook(() => useStored<string[]>("studentos_tools_planner", []));
    act(() => result.current[1](["study task"]));
    expect(result.current[0]).toEqual(["study task"]);
  });
});