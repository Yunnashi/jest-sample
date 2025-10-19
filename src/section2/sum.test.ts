import { sum } from './sum';

it("1と2の和は3になる", () => { // itでもtestでも動作する
  expect(sum(1, 2)).toBe(3); // toBeは結果が3であることを期待する
});