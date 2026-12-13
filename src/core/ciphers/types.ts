/**
 * 暗号方式が公開する関数の形（境界の契約）。
 *
 * ここに置くのは呼び出し側から見た形だけで、剰余演算や攻撃アルゴリズムの中身は各方式の
 * モジュールに書く（AGENTS.md「実装の分担」により、core の中身は仕様を日本語で
 * 書き下してから実装する）。各方式は encrypt / decrypt / attack を 1 セットで公開する（DESIGN.md §5）。
 */

/** 鍵の型は方式ごとに異なる（シーザー: シフト量、ヒル: 行列）ため型引数で受ける */
export interface Cipher<Key> {
  readonly encrypt: (plaintext: string, key: Key) => string;
  readonly decrypt: (ciphertext: string, key: Key) => string;
  /**
   * 解読攻撃。将来の防御モード（DESIGN.md §6）の準備で、プレイヤーが直接叩く導線は置かない
   * （DESIGN.md §4）。返すのは確からしい順に並べた鍵の候補。
   *
   * 攻撃を複数持つ方式（DESIGN.md §5 の「attack(s)」）は横展開のときに拡張する。
   * 先回りして一般化しない。
   */
  readonly attack: (ciphertext: string) => readonly Key[];
}
