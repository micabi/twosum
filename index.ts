const { styleText } = require( "node:util" );

// const nums: number[] = [ 3, 2, 3 ];
// const target: number = 6;

// const nums = [ 2, 7, 11, 15 ];
// const target = 9;

// const nums = [ 3, 2, 4 ];
// const target = 6;

const nums = [ 4, -2, 5, 0, 6, 3, 2, 7 ];
const target = 1;

// 足したらtargetになる配列のインデックスを返す


function twoSum ( nums: number[], target: number ) {

  console.log( `与えられたnums: `, nums );
  console.log( `与えられたtarget: `, target );
  console.log( `=========` );
  // const ans: number[] = [];

  // const map: Map<number, number> = new Map();
  // const xArray: number[] = [];


  // for ( let i: number = 0; i < nums.length; i++ ) {
  //   map.set( nums[ i ]!, i ); // value => index
  // }

  // console.log( map ); // mapのkeyにあたるものがnumのvalue
  // console.log( `=========` );

  // for ( let j: number = 0; j < nums.length; j++ ) {
  //   // nums[j] + x = target;
  //   const x: number = target - nums[ j ]!; // nums[j]に足したらtargetになる値x
  //   xArray.push( x );

  //   // xという値を持つnumsの要素があれば答えの候補ということになる。
  //   console.log( `xArray[${ j }]`, xArray[ j ] );
  //   console.log( `mapに${ x }というkeyがあるかどうか(numsに${ x }という値のものはあるかどうか)`, map.has( x ) );
  //   console.log( `その値xのインデックス番号は？: ${ map.get( x ) }` );
  //   console.log( `そのxのインデックス番号[${ map.get( x ) }]はnumsに入っているインデックス番号[${ j }]と違うか？`, map.get( x ) !== j );

  //   if ( map.has( x ) && map.get( x ) !== j ) {
  //     ans.push( j );
  //   }
  // }
  // console.log( `---------` );
  // console.log(`target - nums[i]の結果を収めた配列:`, xArray );

  // console.log( `---------` );
  // // console.log( ans );

  // if ( ans.length > 0 ) {
  //   return ans;
  // } else {
  //   return [];
  // }

  const answer: number[][] = [];
  const xArray: number[] = [];
  const map: Map<number, number> = new Map();

  for ( let i: number = 0; i < nums.length; i++ ) {

    console.log(`nums: ${nums}`);
    console.log(`nums[${i}]: ${nums[i]}`);


    const x: number = target - nums[ i ]!;
    xArray.push( x );

    console.log( map );
    console.log( `loops: ${ styleText( 'green', `${ i }` ) }: `, `xの値: target - nums[i] ${ target } - ${ nums[ i ] } = ${ styleText( 'cyan', `${ x }` ) }。`, `${ styleText( 'cyan', `${ x }` ) }はmapのキーに存在するか?: ${ styleText( 'magenta', `${ map.has( x ) }` ) }` );

    if ( map.has( x ) ) {
      console.log( `${ styleText( 'bgGray', `nums[${ map.get( x ) }]にありました😃` ) } `, `nums[${map.get(x)!}] が ${styleText('red', `${nums[ map.get(x)! ]}`)} でnumsに存在します。` );
      answer.push( [ map.get( x )!, i ] );
      console.log( `このループでmapに追加することになる  ${styleText('red', `${ nums[ i ] }`)}  => ${ i }  がペアになります。ここでループを抜けて処理を終了しても大丈夫です。` );
    }


    // map.setをする前にmap.has(x)でnums[i]を探す。
    map.set( nums[ i ]!, i );
    console.log( `mapに  ${ nums[ i ] }  => ${ i }  を追加` );
    console.log( `-----` );


  }

  console.log( `nums: `, nums );
  console.log( `nums Map: `, map );
  console.log( `xArray: `, xArray );
  console.log( `answer: `, answer );

  if ( answer.length > 0 ) {
    return answer[ 0 ];
  } else {
    return [];
  }
};



console.log( twoSum( nums, target ) );