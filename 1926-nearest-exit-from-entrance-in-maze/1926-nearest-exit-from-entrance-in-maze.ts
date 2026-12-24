function nearestExit(maze: string[][], entrance: number[]): number {

    let m = maze.length
    let n = maze[0].length
    let seen = new Set()

    let queue = []
    queue.push([entrance, 0])
    let head = 0
    seen.add(`${entrance[0]}|${entrance[1]}`)
    while (head < queue.length) {
        let [[x, y], cost] = queue[head]
        head += 1
        


        let dir = [[1, 0], [-1, 0], [0, 1], [0, -1]]
        for (const d of dir) {
            let new_x = x + d[0]
            let new_y = y + d[1]

            if (new_x >= 0 && new_x < m && new_y >= 0 && new_y < n) {
                let next = maze[new_x][new_y]
                let key = String(new_x) + '|' + String(new_y)
               
                if (next == '.' && !seen.has(key)) {
                    seen.add(key)
                    // console.log(x,y , "to", new_x, new_y)
                    if ((new_x == 0 || new_x + 1 == m || new_y == 0 || new_y + 1 == n)) {
                        return cost + 1
                    }
                    queue.push([[new_x, new_y], cost + 1])
                }
            }

        }
    }

    return -1
};

