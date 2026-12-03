function firstMissingPositive(nums: number[]): number {


    let set = new Set(nums)
    let start = 1
    // console.log(set, set.has(start),!set.has(start))
    while (set.has(start)) {
        start += 1
        // console.log(start)
    }

    return start
};