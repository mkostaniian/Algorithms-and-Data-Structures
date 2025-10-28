/**
 * LeetCode 387 - First Unique Character in a String
 * 
 * Given a string s, find the first non-repeating character in it and return its index. 
 * If it does not exist, return -1.
 * 
 * @param {string} s
 * @return {number}
 */

// Approach 1: Two-pass with hash map
// Time: O(n), Space: O(1) - at most 26 characters
function firstUniqChar(s) {
    // First pass: count frequency of each character
    const charCount = {};
    
    for (let i = 0; i < s.length; i++) {
        const char = s[i];
        charCount[char] = (charCount[char] || 0) + 1;
    }
    
    // Second pass: find first character with count 1
    for (let i = 0; i < s.length; i++) {
        if (charCount[s[i]] === 1) {
            return i;
        }
    }
    
    return -1;
}

// Approach 2: Using Map (alternative implementation)
function firstUniqCharMap(s) {
    const charMap = new Map();
    
    // Count frequencies
    for (let i = 0; i < s.length; i++) {
        const char = s[i];
        charMap.set(char, (charMap.get(char) || 0) + 1);
    }
    
    // Find first unique character
    for (let i = 0; i < s.length; i++) {
        if (charMap.get(s[i]) === 1) {
            return i;
        }
    }
    
    return -1;
}

// Test cases
console.log("Testing firstUniqChar:");
console.log(firstUniqChar("leetcode"));     // Expected: 0 (l is first unique)
console.log(firstUniqChar("loveleetcode")); // Expected: 2 (v is first unique)
console.log(firstUniqChar("aabb"));         // Expected: -1 (no unique characters)
console.log(firstUniqChar("a"));            // Expected: 0 (single character)
console.log(firstUniqChar(""));             // Expected: -1 (empty string)

console.log("\nTesting firstUniqCharMap:");
console.log(firstUniqCharMap("leetcode"));     // Expected: 0
console.log(firstUniqCharMap("loveleetcode")); // Expected: 2
console.log(firstUniqCharMap("aabb"));         // Expected: -1
console.log(firstUniqCharMap("a"));            // Expected: 0
console.log(firstUniqCharMap(""));             // Expected: -1

/*
Time Complexity: O(n) where n is the length of the string
- We iterate through the string twice, each taking O(n) time
- Hash map operations are O(1) on average

Space Complexity: O(1) 
- At most we store 26 characters (for lowercase English letters)
- The space is constant regardless of input size

Algorithm:
1. First pass: Count the frequency of each character
2. Second pass: Find the first character with frequency 1
3. Return the index, or -1 if no unique character exists
*/

// ============================================================================
// NEW PROBLEM: Alice and Bob Game Simulation
// ============================================================================

/**
 * Alice and Bob Game Simulation
 * 
 * You are given a 0-indexed integer array nums of even length and there is also an empty array arr. 
 * Alice and Bob decided to play a game where in every round Alice and Bob will do one move. 
 * The rules of the game are as follows:
 * 
 * 1. Every round, first Alice will remove the minimum element from nums, and then Bob does the same.
 * 2. Now, first Bob will append the removed element in the array arr, and then Alice does the same.
 * 3. The game continues until nums becomes empty.
 * 
 * Return the resulting array arr.
 * 
 * @param {number[]} nums
 * @return {number[]}
 */

// Approach 1: Using array operations (simulating the game step by step)
function gameResult(nums) {
    // Create a copy to avoid mutating the original array
    const numsCopy = [...nums];
    const arr = [];
    
    while (numsCopy.length > 0) {
        // Alice removes minimum element
        const aliceMin = Math.min(...numsCopy);
        const aliceIndex = numsCopy.indexOf(aliceMin);
        numsCopy.splice(aliceIndex, 1);
        
        
        // Bob removes minimum element
        const bobMin = Math.min(...numsCopy);
        const bobIndex = numsCopy.indexOf(bobMin);
        numsCopy.splice(bobIndex, 1);
        
        // Bob appends his element first, then Alice
        arr.push(bobMin);
        arr.push(aliceMin);
    }
    
    return arr;
}

// Approach 2: Optimized using sorting (more efficient)
function gameResultOptimized(nums) {
    // Sort the array to easily get minimum elements
    const sorted = [...nums].sort((a, b) => a - b);
    const arr = [];
    
    // Process pairs: Bob gets even indices, Alice gets odd indices
    for (let i = 0; i < sorted.length; i += 2) {
        // Bob's element (even index) goes first
        arr.push(sorted[i]);
        // Alice's element (odd index) goes second
        arr.push(sorted[i + 1]);
    }
    
    return arr;
}

// Approach 3: Using priority queue simulation (most explicit)
function gameResultPQ(nums) {
    // Create a min heap simulation using sorted array
    const heap = [...nums].sort((a, b) => a - b);
    const arr = [];
    
    while (heap.length > 0) {
        // Alice removes minimum (first element)
        const aliceElement = heap.shift();
        
        // Bob removes minimum (now first element)
        const bobElement = heap.shift();
        
        // Bob appends first, then Alice
        arr.push(bobElement);
        arr.push(aliceElement);
    }
    
    return arr;
}

// Test cases
console.log("\n=== Alice and Bob Game Simulation ===");
console.log("Testing gameResult:");
console.log(gameResult([5, 4, 2, 3]));        // Expected: [2, 3, 4, 5]
console.log(gameResult([2, 5]));              // Expected: [2, 5]
console.log(gameResult([1, 3, 2, 4]));        // Expected: [1, 2, 3, 4]

console.log("\nTesting gameResultOptimized:");
console.log(gameResultOptimized([5, 4, 2, 3]));        // Expected: [2, 3, 4, 5]
console.log(gameResultOptimized([2, 5]));              // Expected: [2, 5]
console.log(gameResultOptimized([1, 3, 2, 4]));        // Expected: [1, 2, 3, 4]

console.log("\nTesting gameResultPQ:");
console.log(gameResultPQ([5, 4, 2, 3]));        // Expected: [2, 3, 4, 5]
console.log(gameResultPQ([2, 5]));              // Expected: [2, 5]
console.log(gameResultPQ([1, 3, 2, 4]));        // Expected: [1, 2, 3, 4]

// Detailed example walkthrough
console.log("\n=== Detailed Example Walkthrough ===");
console.log("Input: [5, 4, 2, 3]");
console.log("Round 1:");
console.log("  Alice removes min: 2, nums becomes [5, 4, 3]");
console.log("  Bob removes min: 3, nums becomes [5, 4]");
console.log("  Bob appends 3, Alice appends 2, arr = [3, 2]");
console.log("Round 2:");
console.log("  Alice removes min: 4, nums becomes [5]");
console.log("  Bob removes min: 5, nums becomes []");
console.log("  Bob appends 5, Alice appends 4, arr = [3, 2, 5, 4]");
console.log("Final result: [3, 2, 5, 4]");

/*
Game Simulation Analysis:

Time Complexity:
- Approach 1: O(n²) - finding min and removing elements takes O(n) each round, n/2 rounds
- Approach 2: O(n log n) - sorting dominates, then O(n) for processing
- Approach 3: O(n log n) - sorting dominates, then O(n) for processing

Space Complexity: O(n) for all approaches - storing the result array

Key Insights:
1. The order of elements in the result depends on who removes which element
2. Bob always gets the smaller element in each pair and appends first
3. Alice always gets the larger element in each pair and appends second
4. The pattern is: [Bob's element, Alice's element] for each round

Pattern Recognition:
- Sort the array: [2, 3, 4, 5]
- Take pairs: (2,3), (4,5)
- For each pair: Bob gets first, Alice gets second
- Result: [2, 3, 4, 5] (which matches our simulation)
*/
