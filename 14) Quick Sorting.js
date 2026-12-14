// Quick Sorting In DSA;
// Efficient / Divide-and-Conquer Sorts — O(n log n). Standard choices for large datasets:
// - Quick Sort?
// Picks a "pivot" element and partitions the remaining elements into smaller and larger groups around it.

// Question and Problem;
// Q) Sort the array with Quick Sorting;
function findPivotIndx(arr, first, last) {
  let pivot = arr[first];
  let i = first + 1,
    j = last;
  while (i <= j) {
    while (i <= last && arr[i] <= pivot) i++;
    while (j >= first && arr[j] > pivot) j--;

    if (i < j) {
      swap(arr, i, j);
    }
  }
  swap(arr, j, first);
  return j;
}
function quickSort(arr, first, last) {
  if (first >= last) return;
  let pIdx = findPivotIndx(arr, first, last);
  quickSort(arr, first, pIdx - 1);
  quickSort(arr, pIdx + 1, last);
}
function swap(arr, i, j) {
  let temp = arr[i];
  arr[i] = arr[j];
  arr[j] = temp;
}

let arr = [19, 3, 12, 25, 17, 88, 22];
quickSort(arr, 0, arr.length - 1);
console.log(arr);

// =============================================================================
