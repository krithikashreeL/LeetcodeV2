function findCircleNum(isConnected: number[][]): number {
    let seen = new Set()
    let count = 0
    let n = isConnected.length
    function bfs(parent) {
        let queue = [parent]

        while (queue.length > 0) {
            let head = queue.shift()!
            let val = isConnected[head]

            for (let i = 0; i < n; i++) {
                if (val[i] == 1 && !seen.has(i)) {
                    queue.push(i)
                    seen.add(i)
                }
            }
        }

    }

    for (let i = 0; i < n; i++) {
        if (!seen.has(i)) {
            count += 1
            bfs(i)
        }
    }
    return count
};