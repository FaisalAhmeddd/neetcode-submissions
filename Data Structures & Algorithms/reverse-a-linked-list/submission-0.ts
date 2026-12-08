/**
 * Definition for singly-linked list.
 * class ListNode {
 *     constructor(val = 0, next = null) {
 *         this.val = val;
 *         this.next = next;
 *     }
 * }
 */

class Solution {
    /**
     * @param {ListNode} head
     * @return {ListNode}
     */
    reverseList(head: ListNode | null): ListNode {
        let n: ListNode | null = head;
        let prev: ListNode | null = null;

        while (n !== null) {
            const temp: ListNode | null = n.next; 
            n.next = prev;                       
            prev = n;                             
            n = temp;                             
        }

        return prev; 
    }
}
