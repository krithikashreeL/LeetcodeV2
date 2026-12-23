function minReorder(n: number, connections: number[][]): number {

    let score = 0
    let seen = new Set()
    seen.add(0)


    while (seen.size < n) {
        let toCheck = []
        for (const [src, dest] of connections) {
            if (seen.has(dest)) {
                seen.add(src)
                continue

            } else if (seen.has(src) && !seen.has(dest)) {
                seen.add(dest)
                score += 1
            } else {
                toCheck.push([src, dest])
            }
        }
        connections = toCheck.toReversed()
    }


    return score
};