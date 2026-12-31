---
slug: binary-search
title: Binary Search
category: Algorithms · Searching
description: Understand the algorithm, visualize the search process, and compare implementations in Java and Python.
updated: Updated Dec 4, 2026 · 6 min read
author: Tushar Keshari
order: 1
draft: true
---

Binary search is an efficient algorithm for finding a target value in a **sorted** collection. Instead of checking every element, it repeatedly divides the search interval in half.

## How It Works

1. Find the middle element of the current interval.
2. If it equals the target, the search is complete.
3. If the target is smaller, continue in the left half.
4. If the target is larger, continue in the right half.
5. Repeat until the target is found or the interval is empty.

> **Prerequisite:** the array must be sorted.

## Example

For `arr = [2, 4, 7, 10, 15, 20]` and `target = 15`:

| Step | Middle | Action |
| --- | ---: | --- |
| 1 | 10 | Search the right half |
| 2 | 15 | Target found |

## Implementation

<!-- implementation-tabs -->
```java
static int binarySearch(int[] arr, int target) {
    int left = 0;
    int right = arr.length - 1;

    while (left <= right) {
        int mid = left + (right - left) / 2;

        if (arr[mid] == target) return mid;

        if (arr[mid] < target) {
            left = mid + 1;
        } else {
            right = mid - 1;
        }
    }

    return -1;
}
```

```python
def binary_search(arr, target):
    left = 0
    right = len(arr) - 1

    while left <= right:
        mid = left + (right - left) // 2

        if arr[mid] == target:
            return mid
        if arr[mid] < target:
            left = mid + 1
        else:
            right = mid - 1

    return -1
```

```cpp
#include <vector>

int binarySearch(const std::vector<int>& arr, int target) {
    int left = 0;
    int right = static_cast<int>(arr.size()) - 1;

    while (left <= right) {
        int mid = left + (right - left) / 2;

        if (arr[mid] == target) return mid;

        if (arr[mid] < target) {
            left = mid + 1;
        } else {
            right = mid - 1;
        }
    }

    return -1;
}
```

## Complexity

| Time (average/worst) | Space |
| --- | --- |
| `O(log n)` | `O(1)` |

## Key Points

- Binary search reduces the remaining search area by half each iteration.
- Returning `-1` commonly indicates that the target is not present.
- Use `left + (right - left) / 2` or its language equivalent to avoid overflow in languages with fixed-size integers.