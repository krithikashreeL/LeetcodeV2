function eventualSafeNodes(graph: number[][]): number[] {


    let terminalNodes = new Set<number>()

    for (let i = 0; i < graph.length; i++) {
        let item = graph[i]
        if (item.length < 1) {
            terminalNodes.add(i)
        }
    }

    if (terminalNodes.size == 0) {
        return []
    }


    let result = new Set<number>()
    let memo = new Map<number, boolean>()

    function dfs(path, parent, src) {
        if (path.has(parent)) {
            return false
        }

        if (memo.has(parent)) {
            return memo.get(parent)
        }
        if (terminalNodes.has(parent)) {
            memo.set(parent, true)
            return true
        }

        let nextSteps = graph[parent]
        path.add(parent)
        for (const n of nextSteps) {
            let isSafe = dfs(path, n, src)

            if (!isSafe) {
                path.delete(parent)
                memo.set(parent, false)
                return false
            }
        }
        path.delete(parent)
        memo.set(parent, true)
        return true

    }


    for (let i = 0; i < graph.length; i++) {
        let seen = new Set()
        if (dfs(seen, i, i)) {
            result.add(i)
        }

    }

    // console.log(result)
    return Array.from(result)
};


