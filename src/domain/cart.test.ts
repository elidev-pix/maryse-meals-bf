import { expect, test } from "vitest";
import { change, total } from "./cart";
const d = { id: "a", category: "x", name: "Shawarma", prices: [3000] };
test("ajoute, cumule puis retire", () => {
  const two = change(change([], d, 3000, 1), d, 3000, 1);
  expect(total(two)).toBe(6000);
  expect(change(two, d, 3000, -2)).toEqual([]);
});
