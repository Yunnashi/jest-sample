// 例外処理のテスト
import { divide, ZeroDivisorError } from './divide';

// toThrow
it("0で割るとエラーが発生する", () => {
    // 例外処理では、関数を直接渡すのではなく無名関数でラップする必要がある
    // そうしないと、例外が発生した時点で関数の実行が停止してしまうから
    expect(() => divide(10, 0)).toThrow(); // 例外が投げられることを期待する
    expect(() => divide(10, 0)).toThrow("0で割ることはできません"); // 例外メッセージを指定して期待する
    expect(() => divide(10, 0)).toThrow(ZeroDivisorError); // 特定のエラー型の例外が投げられることを期待する
});