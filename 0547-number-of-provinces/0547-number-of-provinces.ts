function findCircleNum(isConnected: number[][]): number {


    let seen = new Set()
    let n = isConnected.length
    function dfs(node) {
        let paths = isConnected[node]

        for (let i = 0; i < n; i++) {
            if ( i !== node && paths[i] == 1 && !seen.has(i)) {
                seen.add(i)
                dfs(i)
                // seen.delete(i)
            }
        }

        return

    }

    let count = 0


    for(let i = 0; i < n; i++){
        if(!seen.has(i)){
            dfs(i)
            count += 1
        }
    }

    return count
};