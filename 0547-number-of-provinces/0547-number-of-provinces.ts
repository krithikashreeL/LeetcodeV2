function findCircleNum(isConnected: number[][]): number {


    let map = new Map<number, Set<number>>()

    let n = isConnected.length
    if(n == 1){
        return 1
    }

    for (let i = 0; i < n; i++) {

        for (let j = i; j < n; j++) {
            if (i == j) {
                continue
            }
            let start = map.has(i) ? map.get(i) : new Set<number>()
            let end = map.has(j) ? map.get(j) : new Set<number>()
            if (isConnected[i][j] == 1) {
                start.add(j)
                end.add(i)
            }
            map.set(i, start)
            map.set(j, end)
        }
    }

    let seenNode = new Set()
    let seenPath = new Set()
    function path(node, currentPath) {
        // console.log("inside path")
        let val = map.get(node)
    //    console.log("node", node, "val" , val)
        for (const item of val) {
            //  console.log("node", node, "val" , val, item)
            if (!seenNode.has(item)) {
                seenNode.add(item)
                currentPath.add(item)
                path(item, currentPath)
                currentPath.delete(item)
            }
        }

        seenPath.add(currentPath)
        return
    }


    for (let item of map) {
        if(!seenNode.has(item[0])){
            seenNode.add(item[0])
            let currentPath = new Set()
            path(item[0], currentPath)
        }
    }
    // console.log("seenPath", seenPath)


    return seenPath.size
};