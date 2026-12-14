// Merge Sorting In DSA;
// Efficient / Divide-and-Conquer Sorts — (O(n log n)). Standard choices for large datasets:
// Merge Sort ?
// Splits the list in half recursively, sorts the halves, and merges them back together.

// Question and Problems;
function Merge(arr, first, mid, last) {
  let temp = new Array(last - first + 1);
  let i = first,
    j = mid + 1,
    k = 0;
  while (i <= mid && j <= last) {
    if (arr[i] < arr[j]) {
      temp[k++] = arr[i++];
    } else temp[k++] = arr[j++];
  }
  while (i <= mid) {
    temp[k++] = arr[i++];
  }
  while (j <= last) {
    temp[k++] = arr[j++];
  }
  let p = 0,
    t = first;
  while (p < temp.length) {
    arr[t++] = temp[p++];
  }
}
function Divide(arr, first, last) {
  if (first >= last) return;
  let mid = Math.floor((first + last) / 2);
  Divide(arr, first, mid);
  Divide(arr, mid + 1, last);
  Merge(arr, first, mid, last);
}

let arr = [8, 2, 1, 9, 5, 12, 4, 20];
Divide(arr, 0, arr.length - 1);
console.log(arr);

// ================================================================================
