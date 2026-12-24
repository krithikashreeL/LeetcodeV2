function allPathsSourceTarget(graph: number[][]): number[][] {

    let result = []
    let n = graph.length
    
    let queue :[number, number[]][]  = [[0, [0]]]
    // console.log(graph[0])
    while (queue.length > 0) {
        let [parent, path] = queue.shift()!
        if (parent == n - 1) {
            result.push(path)
            continue
        }
        let child : number[] =   graph[parent]
        if (child.length <= 0) {
            continue
        }
        for (const c of child) {
            let next = [...path]
            next.push(c)
            queue.push([c, next])
        }
    }


    return result
};