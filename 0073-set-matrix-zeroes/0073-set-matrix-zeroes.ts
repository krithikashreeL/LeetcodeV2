/**
 Do not return anything, modify matrix in-place instead.
 */
function setZeroes(matrix: number[][]): void {

    let row = []
    let col = []

    let m = matrix.length
    let n = matrix[0].length

    for (let i = 0; i < m; i++) {
        for (let j = 0; j < n; j++) {
            if (matrix[i][j] == 0) {
                row.push(i)
                col.push(j)
            }
        }
    }

    for(const i of row){
        for(let j = 0; j < n; j++){
            matrix[i][j] = 0
        }
    }


    for(const i of col){
        for(let j = 0; j < m; j++){
            matrix[j][i] = 0
        }
    }
};