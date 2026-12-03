function findRepeatedDnaSequences(s: string): string[] {

    let dict = new Map<string, number>()
    let n = s.length
    let arr = s.split('')
    let result = []
    for (let i = 0; i + 10 <= n; i++) {
        let substring = s.slice(i, i + 10)
        // console.log(substring)
        let val = dict.has(substring) ? dict.get(substring) : 0
        dict.set(substring, val + 1)
        if(val == 1){
            result.push(substring)
        }
    }

   

    // for(const item of dict){
    //     if(item[1] > 1){
    //         result.push(item[0])
    //     }
    // }
    // console.log(dict.get('TTTTTTGTTT'))

    return result
};