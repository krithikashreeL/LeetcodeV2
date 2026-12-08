function canVisitAllRooms(rooms: number[][]): boolean {

    let canUnlock = new Array(rooms.length).fill(false)
    canUnlock[0] = true

    let queue = [0]
    let seen = new Set()

    while (queue.length > 0) {
        let head = queue.shift()!
        let paths = rooms[head]
        seen.add(head)
        for (let item of paths) {
            canUnlock[item] = true
            if (!seen.has(item)) {
                queue.push(item)
            }
        }
    }
    // console.log(canUnlock,canUnlock.filter(item => item == false) )
    return canUnlock.filter(item => item == false).length <= 0
};