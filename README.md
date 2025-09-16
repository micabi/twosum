# 総当たり

与えられた配列の数値の中から合計するとtargetとなる2つの数字の組み合わせを見つけ、そのインデックス番号を答える。

```plaintext
与えられた配列: [ 2, 7, 11, 15 ]
target: 9

答え: [0, 1]
```

## for文

for文を2つ重ねることにより総当りを試みるシンプルな方法。ネストされたループを回すため処理速度は重くなる。

```typescript
function twoSum(nums: number[], target: number): number[] {

    const hit: number[][] = [];
    const ans: number[][] = [];

  for(let i:number = 0; i < nums.length; i++) {
    for(let j: number = 0; j < nums.length; j++) {
      if(nums[i] + nums[j] === target) {
        hit.push([i,j]);
      }
    }
  }

  console.log(hit); // [ [0, 1], [1, 0] ]

  for(let k:number = 0; k < hit.length; k++) {
    if(hit[k][0] !== hit[k][1]) {
      console.log(hit[k]);
      ans.push(hit[k]);
    }
  }

  return ans[0];
};
```

## Mapオブジェクトを使った方法

### Mapオブジェクトの簡単な説明

オブジェクトなので{"key" => "value"}の構造をとる。キーには何でも当てはめることができる。jsonのようなもの。

`new Map();`の形でインスタンスを作成してから使えるようになる。

```typescript
const map: Map<string, number> = new Map();

map.set("a", 1); // {"a" => 1}

// 代表的な使い方
map.set("a", 1); // key="a", value=1をセット

map.get("a"); // "a"というキーの値を取得する 1

map.get("a") === 1 // "a"というキーの値は1か？ ( true / false )

map.has("a"); // "a"というキーの値があるか ( true / false )

map.delete("a");

```

### Map

### 基本的なアルゴリズム(未完成形)

1回ループを回してMapオブジェクトを作る。
Mapオブジェクトに対してもう一度ループを回して答えを見つける。

### ヒント

nums[i]にいくつを足したらtargetと同じ数値になるか？
それをnums[i]ひとつずつ確認していく。

nums[0] = 2に何を足したら9になるか...
nums[1] = 7に何を足したら9になるか...
nums[2] = 11に何を足したら9になるか...
...

```typescript
const nums = [ 2, 7, 11, 15 ];
const target = 9;

function twoSum(nums: number[], target: number) {

  // 答えを入れる配列
  const answer: number[] = [];

  // Mapオブジェクトを初期化
  const map: Map<number, number> = new Map();

  // 配列をMapに代入
  for( let i: number = 0; i < nums.length; i++ ) {
    map.set( nums[i]!, i );
  }

  // Mapオブジェクトの中身
  // {
  //    2 => 0,
  //    7 => 1,
  //    11 => 2,
  //    15 => 3
  // }

  // target = 9
  // nums[i]に足したら9になる値とは何か？
  // → 9からnums[i]を引いた値xである。

  // xを求める式は
  // x = target - nums[i]

  // ループを回せば9からnums[i]を引いた値xが収まった配列ができあがる。

  // nums:             [2, 7, 11, 15]
  // xを入れた配列:  [7, 2, -2,  -6]

  // xを入れた配列にある要素で、かつ、nums配列にもある要素がnums[a] + nums[b] = 9となる組み合わせの候補となる。

  // xを入れた配列、かつ、nums配列にもある要素: [7, 2]

  // 候補nums[a], nums[b]を見つけたらそのインデックス番号a, bを取り出して配列に入れれば答えとなる。

  // xがmap(つまりはnums)の中にあるかどうかを求めるにはMapオブジェクトを使って

  // map.has(x)

  for( let j: number; j < nums.length; j++ ) {
    const x = target - nums[j]!;

    if( map.has( x ) === true ) { // nums[j]の中にxがあったら
      answer.push(j); // インデックスを配列に挿入
    }
  }

  if( answer.length > 0 ) {
    return answer; // 今回の配列ならこれでOK
  } else {
    return [];
  }
}
```

### 注意点

考え方としては以上だが、特定のパターンに対応するため改良を加える必要がある。

```plaintext
特定のパターンの例

与えられた配列: [ 3, 2, 4 ]
target: 6

期待する答え: [ 1, 2]

---

x = 6 - nums[i]

xを収めた配列: [ 3, 4, 2 ]

xを収めた配列の要素、かつnumsにも存在する数字を求めると
answer: [0, 1, 2](全部存在する！)となってしまう。
```

### なぜこんなことが起きたのか？

x = target - nums[i] を求める目的はnums[i]にいくつを足したときにtargetと同じになるかを求めるためであって、nums配列内で足し合わせたときにtargetになる値を直接的にもとめたものではない。

xの値がnumsに存在するだけでなく、さらにはインデックス番号まで同じになっている。

```plaintext
与えられた配列:  [ 3, 2, 4 ]
xを収めた配列:   [ 3, 4, 2 ]
```

つまりtarget = nums[i] * 2の関係にあると
「xは元の配列にも存在し、かつインデックス番号も同じ」という関係になってしまう。

このパターンを排除できれば求めたい答えを出せる。

```typescript
const nums = [ 3, 2, 4 ];
const target = 6;

function twoSum(nums: number[], target: number) {

  // 答えを入れる配列
  const answer: number[] = [];

  // Mapオブジェクトを初期化
  const map: Map<number, number> = new Map();

  // 配列をMapに代入
  for( let i: number = 0; i < nums.length; i++ ) {
    map.set( nums[i]!, i );
  }

  for( let j: number = 0; j < nums.length; j++ ) {

  // target = 6
  // nums[j]に足したら6になる値とは何か？
  // → 6からnums[j]を引いた値xである。

    const x = target - nums[j]!;

    // nums [ 3, 2, 4 ]
    // x        [ 3, 4, 2 ]

    // map.has( x )でxがnumsにあるかどうか
    // [ true, true, true ]

    // map.get( x )でnumsでのインデックス番号を取得
    // [ 0, 2, 1 ]

    // x = 3, nums[0] = 3は、たまたまtarget - nums[j]の結果が3でnums内の要素と合致したが、nums内に3が2つあるという意味ではない。

    // xの値がnumsに存在し、かつインデックス番号も同じ場合とは
    // map.get( x ) === jとなる場合である。これを排除する。

    if( map.has( x ) && map.get( x ) !== j ) {
      answer.push( j );
    }
  }

  if( answer.length > 0 ) {
    return answer;
  } else {
    return [];
  }
}
```

### 応用形

1回のループ内でMapオブジェクトを作りながらnums[i]がMapオブジェクトに存在するか( map.has( x ) )を同時に判定する。

#### ポイント

ループ内の処理の順番に注目。

```typescript
const nums = [ 3, 2, 4 ];
const target = 6;

function twoSum(nums: number[], target: number) {

  const answer: number[][] = [];
  const xArray: number[] = [];
  const map: Map<number, number> = new Map();

  for ( let i: number = 0; i < nums.length; i++ ) {

    const x: number = target - nums[ i ]!;
    xArray.push( x );

    // ループ初回はmapが空なので絶対falseが返る
    // その後もmapを作成しながらループが進むのでnumsにxがない場面が発生する。

    // しかし、初めてtrueが返るループで一気に解が出る。

    if ( map.has( x ) ) { // map.setをする前にmap.has(x)でnums[i]を探す。
      answer.push([map.get(x)!, i]);
    }

    map.set( nums[ i ]!, i ); // ループの最後でmapを作る。

  }

  if(answer.length > 0) {
    return answer[0];
  } else {
    return [];
  }
}
```

#### answer配列を作らずにreturnをしてスマートに

const answer: number[][] = []; const xArray: number[] = []; の部分は理解を助けるために宣言しているが処理上では必須ではない。

```typescript
const nums = [ 3, 2, 4 ];
const target = 6;

function twoSum(nums: number[], target: number) {

  const map: Map<number, number> = new Map();

  for ( let i: number = 0; i < nums.length; i++ ) {

    const x: number = target - nums[ i ]!;

    if ( map.has( x ) ) {
      return [map.get(x)!, i];
    }

    map.set( nums[ i ]!, i );
  }
}
```

map.has(x)がtrueになったとき、xの値とnums[i]の値がペアになる。よってそのインデックス番号はmap.get(x)とiである。

| target    | 6   |     |     |
| --------- | --- | --- | --- |
| i ( map.get(x) )        | 0   | 1   | 2✅   |
| map ( nums ) | 3💘   | 2   | 3✅ |
| x ( target - nums[i] )        | 3   | 4   | 3✅   |

| target    | 1   |     |     |     |     |     |     |     |
| --------- | --- | --- | --- | --- | --- | --- | --- | --- |
| i ( map.get(x) )        | 0   | 1   | 2   | 3   | 4   | 5✅  | 6   | 7   |
| map ( nums ) | 4   | -2💘  | 5   | 0   | 6   | 3✅  | 2   | 7   |
| x ( target - nums[i] )        | -3  | 3   | -4  | 1   | -5  | -2✅ | -1  | -6  |

| target    | 9   |     |     |     |
| --------- | --- | --- | --- | --- |
| i ( map.get(x) )         | 0   | 1✅  | 2   | 3   |
| map ( nums ) | 2💘   | 7✅  | 11  | 15  |
| x ( target - nums[i] )        | 7   | 2✅  | -3  | -6  |
