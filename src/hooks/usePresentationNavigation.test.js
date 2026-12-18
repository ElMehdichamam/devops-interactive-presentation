import { beforeEach, describe, expect, it } from "@jest/globals";
import { act, renderHook } from "@testing-library/react";
import { usePresentationNavigation } from "./usePresentationNavigation.js";

const SLIDES = [{ id: "a" }, { id: "b" }, { id: "c" }];

describe("usePresentationNavigation", () => {
  beforeEach(() => {
    window.history.replaceState(null, "", "/");
  });

  it("borne la navigation aux extrémités et mémorise la direction", () => {
    const { result } = renderHook(() => usePresentationNavigation(SLIDES));

    expect(result.current.index).toBe(0);
    expect(result.current.isFirst).toBe(true);

    act(() => result.current.previous());
    expect(result.current.index).toBe(0);

    act(() => result.current.goTo(99));
    expect(result.current.index).toBe(2);
    expect(result.current.isLast).toBe(true);
    expect(result.current.directionRef.current).toBe(1);

    act(() => result.current.next());
    expect(result.current.index).toBe(2);

    act(() => result.current.previous());
    expect(result.current.index).toBe(1);
    expect(result.current.directionRef.current).toBe(-1);
  });

  it("initialise l'index depuis le hash de l'URL", () => {
    window.history.replaceState(null, "", "#/b");
    const { result } = renderHook(() => usePresentationNavigation(SLIDES));

    expect(result.current.index).toBe(1);
    expect(result.current.slide.id).toBe("b");
  });
});
