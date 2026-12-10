function shortestAlternatingPaths(n: number, redEdges: number[][], blueEdges: number[][]): number[] {

    let graph = new Map<number, Map<string, number[]>>()

    for (let [src, dest] of redEdges) {

        if (!graph.has(src)) {
            graph.set(src, new Map())
        }

        let children = graph.get(src)!

        if (!children.has("red")) {
            children.set("red", [])
        }

        children.get("red")!.push(dest)
    }

    for (let [src, dest] of blueEdges) {

        if (!graph.has(src)) {
            graph.set(src, new Map())
        }

        let children = graph.get(src)!

        if (!children.has("blue")) {
            children.set("blue", [])
        }

        children.get("blue")!.push(dest)
    }
    function dfs(src, dest) {


        let queue: [number, string | null, number][] = [[src, null, 0]]
        let seen = new Set()
        while (queue.length > 0) {
            let [head, color, step] = queue.shift()
            if (head == dest) {
                return step
            }
            // seen.add(head)

            let children = graph.get(head)
            if (!children) {
                continue
            }

            for (const [c, path] of children) {
                if (c !== color) {
                    for (const item of path) {
                        let key = `${item}|${c}`

                        if (!seen.has(key)) {
                            seen.add(key)
                            queue.push([item, c, step + 1])
                        }
                    }
                }
            }
        }


        return -1
    }
    // console.log(graph)

    let result = [0]

    for (let i = 1; i < n; i++) {
        let s = dfs(0, i)
        result.push(s)
    }
    return result
};