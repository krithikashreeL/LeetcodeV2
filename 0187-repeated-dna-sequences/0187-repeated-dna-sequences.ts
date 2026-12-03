function findRepeatedDnaSequences(s: string): string[] {

    let dict = new Map<string, number>()
    let n = s.length
    let result = []
    for (let i = 0; i + 10 <= n; i++) {
        let substring = s.slice(i, i + 10)
        let val = dict.has(substring) ? dict.get(substring) : 0
        dict.set(substring, val + 1)
        if(val == 1){
            result.push(substring)
        }
    }


    return result
};