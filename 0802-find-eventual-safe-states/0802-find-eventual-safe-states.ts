function eventualSafeNodes(graph: number[][]): number[] {

    let terminalNodes = new Set()

    for (let i = 0; i < graph.length; i++) {
        if (graph[i].length == 0) {
            terminalNodes.add(i)
        }
    }


    let memo = new Map<number, boolean>()

    function traverse(parent, path) {
        if (memo.has(parent)) {
            return memo.get(parent)
        }
        if (path.has(parent)) {
            return false
        }

        let child = graph[parent]

        if (child.length == 0) {
            memo.set(parent, true)
            return true
        }
        path.add(parent)

        for (const c of child) {

            let local = traverse(c, path)
            if (local == false) {
                memo.set(parent, false)
                path.delete(c)
                return false
            }


        }

        memo.set(parent, true)
        return true

    }


    let result = []

    for (let i = 0; i < graph.length; i++) {

        let path = new Set<number>()

        if (traverse(i, path)) {
            result.push(i)
        }
    }

    return result




};