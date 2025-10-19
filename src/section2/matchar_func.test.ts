// 基本的なマッチャー関数の使い方

// toBe
it("数値のテスト", () => {
    expect(2 + 2).toBe(4);
})

it("文字列のテスト", () => {
    expect("Hello " + "World").toBe("Hello World");
})

it("booleanのテスト", () => {
    expect(5 > 3).toBe(true);
})

// toEqual （オブジェクトや配列の中身を比較する場合に使用）
it("オブジェクトのテスト", () => {
    const obj1 = { a: 1, b: 2 };
    const obj2 = { a: 1, b: 2 };
    expect(obj1).toEqual(obj2);
})

it("配列のテスト", () => {
    const arr1 = [1, 2, 3];
    const arr2 = [1, 2, 3];
    expect(arr1).toEqual(arr2);
})

// not （期待値と異なることを確認する場合に使用）
it("notを使ったテスト", () => {
    expect(2 + 2).not.toBe(5);
    expect("Hello").not.toBe("World");
    expect([1, 2, 3]).not.toEqual([4, 5, 6]);
})