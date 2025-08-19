# Valid Parentheses    

Determine if a string of brackets is valid by checking matching types and correct closing order    

# How it works    

1. Using a map & look‑ahead:   
When a key (opening bracket) appears, compare `curr` and `next` with `validMap` to decide whether the next char is another opener or the matching closer.   

2. Build `ans` and stage closers in `tmp`:    
Keep appending openers to `ans`.     
If the `next` char is another opener → prepend its expected closer into `tmp` with `tmp = validMap.get(curr) + tmp`    
If the `next` is a closer that should match `curr` → do `tmp = next + tmp` (first closer).     

3. Flush when a closer appears:    
After confirming the first closer, append accumulated `tmp` to `ans` and reset `tmp`, then continue.

# Note     
`tmp = validMap.get(curr) + tmp`:    
To prepend the expected closing bracket so that closers accumulate in reverse order of opening (LIFO), matching nesting.

# complexity     
time: O(n) (single pass over the string)     
Space: Up to O(n) for the temporary tmp buffer (in deeply nested cases)    

# References     
- [LeetCode 20. Valid Parentheses](https://leetcode.com/problems/valid-parentheses/description/)