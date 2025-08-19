/**
 * @param {string} s
 * @return {boolean}
 */
var isValid = function(s) {
    let len = s.length;
    if (len%2 != 0) return false;

    const validMap = new Map([
        ["(", ")"],
        ["{", "}"],
        ["[", "]"]
    ])
    let ans = "";
    let tmp = "";

    for (let i=0; i<len; i++){
        let curr = s[i];
        let next = s[i+1] ?? "";

        if (validMap.has(curr)) {
            if (validMap.has(next)) {
                ans += curr;
                tmp = validMap.get(curr) + tmp;
            } else {
                if (next != validMap.get(curr)) return false;
                ans += curr;
                tmp = next + tmp;
                ans += tmp;
                tmp = "";
            }
        }
    }
    return ans === s;
};

console.log(isValid("()"));             //true
console.log(isValid("()[]{}"));         //true
console.log(isValid("(]"));             //false
console.log(isValid("([])"));           //true
console.log(isValid("([)]"));           //false
console.log(isValid("[[{{(())}}]]"));   //true
console.log(isValid("[[{{((})}}]]"));   //false
console.log(isValid("[{()}](){}"));     //true