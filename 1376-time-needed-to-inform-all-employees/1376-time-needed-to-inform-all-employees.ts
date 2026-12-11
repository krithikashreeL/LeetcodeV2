function numOfMinutes(n: number, headID: number, manager: number[], informTime: number[]): number {

    let levels: number[][] = []

    let graph = new Map<number, number[]>()

    for (let i = 0; i < n; i++) {
        let m = manager[i]
        if(m == -1){
            continue
        }
        if (!graph.has(m)) {
            graph.set(m, [])
        }
        let val = graph.get(m)
        val.push(i)
        graph.set(m, val)
    }


    // let queue = [[headID, 0]]
    let queue: number[][] = [[headID, 0]]
    let maxTime = 0

    while (queue.length > 0) {
        let [head, time] = queue.shift()!

        maxTime = Math.max(maxTime, time)

        let child = graph.get(head)

        if (!child) continue

        for (const c of child) {
            queue.push([c, time + informTime[head]])
        }
    }

    return maxTime
    
};


