function findKthLargest(nums: number[], k: number): number {


    function maxHeap(parent, arr) {

        let left = parent * 2 + 1
        let right = parent * 2 + 2
        let greatest = parent

        let n = arr.length

        if (left >= 0 && left < n && arr[left] > arr[greatest]) {
            greatest = left
        }

        if (right >= 0 && right < n && arr[right] > arr[greatest]) {
            greatest = right
        }

        if (greatest !== parent) {
            [arr[greatest], arr[parent]] = [arr[parent], arr[greatest]]
            maxHeap(greatest, arr)
        }

        return
    }

    function heapify(arr) {
        let lastparent = Math.round((arr.length - 1) / 2)
        for (let i = lastparent; i >= 0; i--) {
            maxHeap(i, arr)
        }

        return arr
    }
    let arr = heapify(nums)
    let max = arr[0]
    // console.log(arr)
    for (let i = 0; i < k; i++) {
        max = arr[0]
        // console.log("i", i, max)
        let lastelement = arr[arr.length - 1]
        arr[0] = lastelement
        arr.pop()
        maxHeap(0, arr)
    }

    return max
};