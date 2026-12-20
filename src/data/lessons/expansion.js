// Original Pipo lessons. Problem links refer to related interview problems, not copied prompts.
import outputs from './sampleOutputs.js'
import { returns } from './helpers.js'
const chapter = (title, concept, complexity, signature, prompt, hint, solution, cases, lc = null, difficulty = 'Medium') =>
  ({ title, concept, complexity, signature, prompt, hint, solution, cases, lc, difficulty })
const C = chapter
export const campaign = [
{world:'Class Citadel', title:'Objects & Projects', kind:'castle', grass:'#a5b4fc', level:'Intermediate', chapters:[
C('Classes and state','A class groups behaviour and persistent state. Each instance holds its own attributes; self refers to that instance.','O(1) per counter update','counter_total(values)','Use a Counter class with an add method to accumulate a list of integers. Return its final total.','Start each instance at zero in __init__.',`class Counter:
    def __init__(self):
        self.total = 0
    def add(self, value):
        self.total += value

def counter_total(values):
    c = Counter()
    for v in values:
        c.add(v)
    return c.total`,[['[2, 5, -1]','6'],['[]','0'],['[-3, -4]','-7']],null,'Easy'),
C('Inheritance and polymorphism','A subclass can override a method while inheriting the parent interface. Call the same method without branching on the object type.','O(n) time, O(n) output','animal_sounds(names)','Create Animal and Dog classes. Animal.speak returns "quiet"; Dog.speak returns "woof". Return sounds for names, using Dog for "dog".','Create each instance and call speak.',`class Animal:
    def speak(self):
        return "quiet"
class Dog(Animal):
    def speak(self):
        return "woof"

def animal_sounds(names):
    return [(Dog() if n == "dog" else Animal()).speak() for n in names]`,[["['dog','cat']","['woof','quiet']"],['[]','[]'],["['dog','dog']","['woof','woof']"]],null,'Easy'),
C('Testing and edge cases','Write a small pure function, then test normal inputs, boundaries and empty data. Assertions make assumptions executable.','O(n) time, O(1) extra space','safe_average(nums)','Return the arithmetic mean, or 0 for an empty list.','Check for an empty list before dividing.',`def safe_average(nums):
    if not nums:
        return 0
    return sum(nums) / len(nums)`,[['[2,4,6]','4'],['[]','0'],['[-2,3]','0.5']],null,'Easy'),
C('Capstone: inventory','A dictionary maps an item to a quantity; process commands in order. State transitions should preserve invariants, such as stock never becoming negative.','O(n) expected time, O(k) space','inventory(commands)','Commands are (name, change) pairs. Update quantities, clamping each update to zero. Return the final dictionary.','Use get(name, 0) and max.',`def inventory(commands):
    stock = {}
    for name, delta in commands:
        stock[name] = max(0, stock.get(name, 0) + delta)
    return stock`,[["[('gem',3),('gem',-5)]","{'gem':0}"],['[]','{}'],["[('a',2),('b',1),('a',3)]","{'a':5,'b':1}"]],null,'Easy')
]},
{world:'Complexity Observatory', title:'Algorithm Analysis & Recursion', kind:'orbit', grass:'#9ed9ff', level:'Beginner', chapters:[
C('Big O and linear scans','Input size n measures how work grows. One scan examines each element once, while nested full scans perform n² work. Count operations rather than seconds.','O(n) time, O(1) extra space','count_positive(nums)','Count positive values in a list. Zero is not positive.','Increment a counter only when a number exceeds zero.',`def count_positive(nums):
    count = 0
    for x in nums:
        if x > 0:
            count += 1
    return count`,[['[-1,0,2,3]','2'],['[]','0'],['[0,-2]','0']],null,'Easy'),
C('Logarithmic work','Repeated halving shrinks the input exponentially. For positive n, after roughly log₂(n) divisions by two we reach one.','O(log n) time, O(1) space','halvings(n)','For a positive integer n, count how many floor divisions by 2 reach 1.','While n > 1, use n //= 2.',`def halvings(n):
    steps = 0
    while n > 1:
        n //= 2
        steps += 1
    return steps`,[['16','4'],['1','0'],['13','3']],null,'Easy'),
C('Recursion and the call stack','Recursion solves a smaller instance of the same problem. A base case must stop the calls; every recursive step must approach it.','O(n) time, O(n) call stack','factorial(n)','Return n factorial for nonnegative n.','0! is 1; multiply n by factorial(n-1).',`def factorial(n):
    if n <= 1:
        return 1
    return n * factorial(n-1)`,[['5','120'],['0','1'],['3','6']],null,'Easy'),
C('Divide and conquer','Split a problem into smaller independent parts and combine their answers. For a sum, the total work is linear even though the depth is logarithmic.','O(n) time, O(log n) stack','divide_sum(nums)','Sum a list using recursive index ranges; return 0 for an empty list.','Use half-open intervals and split at their midpoint.',`def divide_sum(nums):
    def solve(l,r):
        if l == r:
            return 0
        if r-l == 1:
            return nums[l]
        m = (l+r)//2
        return solve(l,m)+solve(m,r)
    return solve(0,len(nums))`,[['[4,-1,2]','5'],['[]','0'],['[9]','9']],null,'Easy')
]},
{world:'Array Archipelago', title:'Arrays, Hashing & Strings', kind:'data', grass:'#56ddc1', level:'Beginner', chapters:[
C('Hash sets','A hash set remembers membership in expected constant time. The tradeoff for avoiding repeated scans is additional storage.','O(n) expected time, O(n) space','duplicate(nums)','Return whether any integer appears more than once.','Compare the set size to the list size.',`def duplicate(nums):
    return len(set(nums)) != len(nums)`,[['[1,2,1]','True'],['[]','False'],['[1,2,3]','False']],'contains-duplicate','Easy'),
C('Two Sum','Store values already visited with their indices. The complement target minus current value tells us exactly what to search for.','O(n) expected time, O(n) space','two_sum(nums, target)','Return the two distinct indices in ascending order whose values sum to target. Exactly one pair exists.','Check the complement before storing the current number.',`def two_sum(nums, target):
    seen = {}
    for i,x in enumerate(nums):
        if target-x in seen:
            return [seen[target-x], i]
        seen[x] = i`,[['[2,7,11,15],9','[0,1]'],['[3,3],6','[0,1]'],['[-2,4,7],5','[0,2]']],'two-sum','Easy'),
C('Frequency maps','Frequency maps count how often each value occurs. Equal counts establish that two strings contain the same multiset of characters.','O(n+m) expected time, O(k) space','anagram(a,b)','Return true if a and b contain the same characters with the same counts. Case matters.','Use collections.Counter.',`from collections import Counter
def anagram(a,b):
    return Counter(a) == Counter(b)`,[["'listen','silent'","True"],["'aab','abb'","False"],["'',''","True"]],'valid-anagram','Easy'),
C('Prefix sums','Store a cumulative sum with an initial zero. The sum of a half-open range [l,r) is prefix[r]-prefix[l].','O(n+q) time, O(n) extra space','range_sums(nums, queries)','For each (l,r) half-open range, return its sum. Indices are valid.','Build one prefix array, then answer all queries.',`def range_sums(nums, queries):
    p = [0]
    for x in nums:
        p.append(p[-1]+x)
    return [p[r]-p[l] for l,r in queries]`,[['[2,4,-1],[(0,2),(1,3)]','[6,3]'],['[],[(0,0)]','[0]'],['[7],[]','[]']],'range-sum-query-immutable','Easy'),
C('Prefix products','The product except self can be calculated without division: combine the product to the left and the product to the right. Zeros need no special handling.','O(n) time, O(1) extra space excluding output','product_except(nums)','Return products of all other elements for each position. Do not divide.','Fill left products, then multiply by a right-running product.',`def product_except(nums):
    out = [1]*len(nums)
    p = 1
    for i,x in enumerate(nums):
        out[i] = p
        p *= x
    p = 1
    for i in range(len(nums)-1,-1,-1):
        out[i] *= p
        p *= nums[i]
    return out`,[['[1,2,3,4]','[24,12,8,6]'],['[0,2,3]','[6,0,0]'],['[0,0]','[0,0]']],'product-of-array-except-self')
]},
{world:'Pointer Peaks', title:'Two Pointers & Sliding Windows', kind:'peaks', grass:'#78ccfc', level:'Intermediate', chapters:[
C('Opposite pointers','A palindrome can be checked from both ends. After matching the outer pair, the remaining substring must also be a palindrome.','O(n) time, O(1) extra space','palindrome(s)','Ignore non-alphanumeric characters and case; return whether s reads the same in both directions.','Advance each pointer past punctuation before comparing.',`def palindrome(s):
    l,r = 0,len(s)-1
    while l < r:
        if not s[l].isalnum():
            l += 1
        elif not s[r].isalnum():
            r -= 1
        elif s[l].lower() != s[r].lower():
            return False
        else:
            l += 1
            r -= 1
    return True`,[["'A man, a plan, a canal: Panama'","True"],["'race a car'","False"],["'!'","True"]],'valid-palindrome','Easy'),
C('Slow and fast pointers','A write pointer marks where the next unique item should go. A read pointer scans sorted input.','O(n) time, O(n) output','unique_sorted(nums)','Return a list of unique values from an already sorted list, preserving order.','Append only when the current value differs from the last output.',`def unique_sorted(nums):
    out = []
    for x in nums:
        if not out or out[-1] != x:
            out.append(x)
    return out`,[['[1,1,2,3,3]','[1,2,3]'],['[]','[]'],['[4,4,4]','[4]']],'remove-duplicates-from-sorted-array','Easy'),
C('Container with most water','Area is distance times the smaller height. Moving the taller side cannot improve area because width shrinks and the shorter height remains.','O(n) time, O(1) space','max_area(h)','Given nonnegative heights, return maximum area between two vertical lines; fewer than two lines yields 0.','Move the pointer at the shorter line.',`def max_area(h):
    l,r = 0,len(h)-1
    best = 0
    while l < r:
        best = max(best,(r-l)*min(h[l],h[r]))
        if h[l] <= h[r]:
            l += 1
        else:
            r -= 1
    return best`,[['[1,8,6,2,5,4,8,3,7]','49'],['[1,1]','1'],['[]','0']],'container-with-most-water'),
C('Fixed sliding window','Rather than resumming k elements each time, subtract the element leaving the window and add the new one.','O(n) time, O(1) space','max_window(nums,k)','Return the maximum sum of exactly k consecutive values; 1 <= k <= len(nums).','Initialize with the first k elements, then slide.',`def max_window(nums,k):
    curr = sum(nums[:k])
    best = curr
    for r in range(k,len(nums)):
        curr += nums[r]-nums[r-k]
        best = max(best,curr)
    return best`,[['[1,4,2,8],2','10'],['[-3,-1,-4],2','-4'],['[5],1','5']],null,'Easy'),
C('Variable sliding window','Maintain a valid window without repeated characters. When a duplicate appears, move the left boundary past its previous occurrence.','O(n) expected time, O(k) space','longest_unique(s)','Return the length of the longest substring without repeated characters.','Remember most recent character positions; never move left backwards.',`def longest_unique(s):
    seen = {}
    l = best = 0
    for r,c in enumerate(s):
        l = max(l,seen.get(c,-1)+1)
        seen[c] = r
        best = max(best,r-l+1)
    return best`,[["'abcabcbb'","3"],["'abba'","2"],["''","0"]],'longest-substring-without-repeating-characters'),
C('Boss: trapping rain water','Water above a bar is bounded by the lower of the maximum heights on either side. Advance the side with the smaller boundary maximum.','O(n) time, O(1) space','trap(h)','Return total water trapped between nonnegative bars.','Track left and right maxima separately.',`def trap(h):
    l,r = 0,len(h)-1
    lm=rm=ans=0
    while l <= r:
        if lm <= rm:
            lm=max(lm,h[l])
            ans+=lm-h[l]
            l+=1
        else:
            rm=max(rm,h[r])
            ans+=rm-h[r]
            r-=1
    return ans`,[['[0,1,0,2,1,0,1,3,2,1,2,1]','6'],['[4,2,0,3,2,5]','9'],['[]','0']],'trapping-rain-water','Hard')
]},
{world:'Sorting Sands', title:'Sorting & Binary Search', kind:'forge', grass:'#f3bf78', level:'Intermediate', chapters:[
C('Insertion sort','Maintain a sorted prefix. Shift larger elements right until the current item fits in the gap.','O(n²) worst-case time, O(n) space for returned copy','insertion(nums)','Return a sorted copy without calling sorted or sort.','Use a while loop to shift larger prefix values.',`def insertion(nums):
    a=nums[:]
    for i in range(1,len(a)):
        value=a[i]
        j=i-1
        while j>=0 and a[j]>value:
            a[j+1]=a[j]
            j-=1
        a[j+1]=value
    return a`,[['[5,2,4,1]','[1,2,4,5]'],['[]','[]'],['[2,-1,2]','[-1,2,2]']],null,'Easy'),
C('Merge sort','Recursively sort two halves and merge the frontmost values. Each depth processes n values and there are log n depths.','O(n log n) time, O(n) auxiliary space','merge_sort(nums)','Return a sorted copy using divide-and-conquer.','Merge two sorted halves using two indices.',`def merge_sort(nums):
    if len(nums)<2:
        return nums[:]
    m=len(nums)//2
    a,b=merge_sort(nums[:m]),merge_sort(nums[m:])
    i=j=0
    out=[]
    while i<len(a) and j<len(b):
        if a[i]<=b[j]:
            out.append(a[i]); i+=1
        else:
            out.append(b[j]); j+=1
    return out+a[i:]+b[j:]`,[['[4,1,3,2]','[1,2,3,4]'],['[]','[]'],['[3,3,-1]','[-1,3,3]']],'sort-an-array'),
C('Binary search','Sorted order lets us discard half of the remaining candidates after every comparison. Keep the interval that could still contain the target.','O(log n) time, O(1) space','binary_search(nums,target)','Return the index of target in a sorted list of distinct values, or -1.','Keep inclusive left and right indices.',`def binary_search(nums,target):
    l,r=0,len(nums)-1
    while l<=r:
        m=(l+r)//2
        if nums[m]==target:
            return m
        if nums[m]<target:
            l=m+1
        else:
            r=m-1
    return -1`,[['[-1,0,3,5,9,12],9','4'],['[1,3],2','-1'],['[],4','-1']],'binary-search','Easy'),
C('Lower bound','Binary search can find the first position satisfying a monotonic predicate, not just equality. Here the predicate is value >= target.','O(log n) time, O(1) space','lower_bound(nums,target)','Return the first index with value >= target, or len(nums) if none.','Use a half-open interval [l,r).',`def lower_bound(nums,target):
    l,r=0,len(nums)
    while l<r:
        m=(l+r)//2
        if nums[m]<target:
            l=m+1
        else:
            r=m
    return l`,[['[1,2,2,4],2','1'],['[1,2],5','2'],['[],0','0']],'search-insert-position','Easy'),
C('Search on the answer','When feasible answers form a monotone sequence, binary search the smallest feasible value. Increasing the eating rate never increases time.','O(n log M) time, O(1) space; M is maximum pile','min_rate(piles,h)','Positive piles, h >= number of piles. Each hour process up to rate from one pile. Return minimum integer rate to finish within h hours.','Compute ceiling division as (p+r-1)//r.',`def min_rate(piles,h):
    l,r=1,max(piles)
    while l<r:
        m=(l+r)//2
        if sum((p+m-1)//m for p in piles)<=h:
            r=m
        else:
            l=m+1
    return l`,[['[3,6,7,11],8','4'],['[30,11,23,4,20],5','30'],['[5],10','1']],'koko-eating-bananas')
]},
{world:'Stack Sanctum', title:'Stacks, Queues & Deques', kind:'data', grass:'#f396b5', level:'Intermediate', chapters:[
C('LIFO and matching brackets','A stack removes the most recently inserted item first. Nested brackets must close in reverse order of opening.','O(n) time, O(n) space','valid_brackets(s)','Return whether a string consisting only of ()[]{} is properly nested.','Push openers; check the popped opener matches each closer.',`def valid_brackets(s):
    stack=[]
    pairs={')':'(',']':'[','}':'{'}
    for c in s:
        if c not in pairs:
            stack.append(c)
        elif not stack or stack.pop()!=pairs[c]:
            return False
    return not stack`,[["'([]{})'","True"],["'([)]'","False"],["'('","False"]],'valid-parentheses','Easy'),
C('FIFO queues','A queue removes the oldest item first. collections.deque provides efficient operations at both ends unlike list.pop(0).','O(n) time, O(n) space','queue_results(ops)','Process integers as enqueue commands and None as dequeue. Return removed values (None for an empty queue).','Use deque and popleft.',`from collections import deque
def queue_results(ops):
    q=deque()
    out=[]
    for op in ops:
        if op is None:
            out.append(q.popleft() if q else None)
        else:
            q.append(op)
    return out`,[['[1,2,None,3,None,None]','[1,2,3]'],['[None]','[None]'],['[]','[]']],null,'Easy'),
C('Monotonic stack','Keep unresolved indices in decreasing temperature order. A warmer value resolves all smaller entries at the top.','O(n) time, O(n) space','warmer_days(t)','For each daily temperature, return days until a strictly warmer one, or zero.','Push indices; pop while the current temperature is warmer.',`def warmer_days(t):
    stack=[]
    ans=[0]*len(t)
    for i,x in enumerate(t):
        while stack and t[stack[-1]]<x:
            j=stack.pop()
            ans[j]=i-j
        stack.append(i)
    return ans`,[['[73,74,75,71,69,72,76,73]','[1,1,4,2,1,1,0,0]'],['[30,30]','[0,0]'],['[]','[]']],'daily-temperatures'),
C('Boss: monotonic deque','A deque holds candidate maxima for the current window in decreasing order. Older indices expire from its front.','O(n) time, O(k) space','window_max(nums,k)','Return maximum values for every window of length k (valid k).','Remove expired indices at the front and dominated values at the back.',`from collections import deque
def window_max(nums,k):
    q=deque()
    out=[]
    for i,x in enumerate(nums):
        if q and q[0]<=i-k:
            q.popleft()
        while q and nums[q[-1]]<=x:
            q.pop()
        q.append(i)
        if i>=k-1:
            out.append(nums[q[0]])
    return out`,[['[1,3,-1,-3,5,3,6,7],3','[3,3,5,5,6,7]'],['[4,4],1','[4,4]'],['[2,1],2','[2]']],'sliding-window-maximum','Hard')
]},
{world:'Linkwood', title:'Linked Lists & Cache Design', kind:'grove', grass:'#a4e887', level:'Intermediate', chapters:[
C('Linked nodes','Unlike an array, a linked list stores a reference to the next node. Traversal is sequential; changing a reference can reconnect the chain in constant time.','O(n) time, O(n) space','linked_values(values)','Build singly linked nodes from values and traverse them to return a list.','Use a dummy head and keep a tail reference.',`class Node:
    def __init__(self,val=0,next=None):
        self.val=val; self.next=next
def linked_values(values):
    dummy=tail=Node()
    for x in values:
        tail.next=Node(x)
        tail=tail.next
    out=[]
    cur=dummy.next
    while cur:
        out.append(cur.val); cur=cur.next
    return out`,[['[3,2,1]','[3,2,1]'],['[]','[]'],['[0]','[0]']],null,'Easy'),
C('Reverse a linked list','Reverse links one by one. Before changing a node reference, save its next node so that the unreversed suffix is not lost.','O(n) time, O(n) input/output adapter space; O(1) reversal','reverse_chain(values)','Build a chain from values, reverse links, then return the reversed node values.','Maintain prev, cur, and nxt.',`class Node:
    def __init__(self,val,next=None):
        self.val=val; self.next=next
def reverse_chain(values):
    head=None
    for x in reversed(values):
        head=Node(x,head)
    prev=None
    while head:
        nxt=head.next
        head.next=prev
        prev=head
        head=nxt
    out=[]
    while prev:
        out.append(prev.val); prev=prev.next
    return out`,[['[1,2,3]','[3,2,1]'],['[]','[]'],['[8]','[8]']],'reverse-linked-list','Easy'),
C('Fast and slow cycle detection','If a linked chain contains a cycle, a pointer moving twice as fast as another eventually meets it. Otherwise the fast pointer reaches the end.','O(n) time, O(1) extra space','has_cycle(nexts)','Nodes are indices; nexts[i] gives the next index or -1. Start at 0 if nonempty. Return whether a cycle is reachable.','Move the fast pointer twice only if both links exist.',`def has_cycle(nexts):
    if not nexts:
        return False
    slow=fast=0
    while fast!=-1 and nexts[fast]!=-1:
        slow=nexts[slow]
        fast=nexts[nexts[fast]]
        if slow==fast:
            return True
    return False`,[['[1,2,1]','True'],['[1,-1]','False'],['[]','False']],'linked-list-cycle','Easy'),
C('Boss: LRU cache','A least-recently-used cache evicts the oldest access. OrderedDict combines a hash map with ordering; reading a key refreshes its position.','O(1) expected per command, O(capacity) space','lru(cap,ops)','Positive capacity. Process ("put",key,value) or ("get",key) commands; return get results (-1 when absent).','Move accessed keys to the end and pop the oldest if full.',`from collections import OrderedDict
def lru(cap,ops):
    d=OrderedDict()
    out=[]
    for op in ops:
        k=op[1]
        if op[0]=='put':
            d[k]=op[2]
            d.move_to_end(k)
            if len(d)>cap:
                d.popitem(last=False)
        elif k in d:
            out.append(d[k]); d.move_to_end(k)
        else:
            out.append(-1)
    return out`,[["2,[('put',1,1),('put',2,2),('get',1),('put',3,3),('get',2)]","[1,-1]"],["1,[('get',1)]","[-1]"],["1,[('put',1,2),('put',1,3),('get',1)]","[3]"]],'lru-cache')
]},
{world:'Timber Temple', title:'Binary Trees & BSTs', kind:'grove', grass:'#6bc79b', level:'Intermediate', chapters:[
C('Tree traversal','Depth-first traversals visit a node before, between, or after its children. Here a tree is represented as (value,left,right), or None.','O(n) time, O(h) stack excluding output','inorder(t)','Return the inorder traversal of a nested tuple binary tree.','Traverse left, append root, traverse right.',`def inorder(t):
    out=[]
    def dfs(node):
        if node is not None:
            v,l,r=node
            dfs(l); out.append(v); dfs(r)
    dfs(t)
    return out`,[['(2,(1,None,None),(3,None,None))','[1,2,3]'],['None','[]'],['(1,None,None)','[1]']],'binary-tree-inorder-traversal','Easy'),
C('Tree depth','A node contributes one level plus the maximum depth of either child. The empty tree has depth zero.','O(n) time, O(h) stack','depth(t)','Return maximum depth of a nested (value,left,right) tree; None is empty.','Recursively combine each child depth.',`def depth(t):
    if t is None:
        return 0
    return 1+max(depth(t[1]),depth(t[2]))`,[['(1,(2,(3,None,None),None),None)','3'],['None','0'],['(1,None,None)','1']],'maximum-depth-of-binary-tree','Easy'),
C('Breadth-first traversal','A queue processes nodes level by level. Capture its current size to separate one layer from the next.','O(n) time, O(w) extra queue space','levels(t)','Return a list of levels from a nested tuple tree, with each level in left-to-right order.','Loop over the current queue size.',`from collections import deque
def levels(t):
    if t is None:
        return []
    q=deque([t]); out=[]
    while q:
        level=[]
        for _ in range(len(q)):
            v,l,r=q.popleft(); level.append(v)
            if l is not None: q.append(l)
            if r is not None: q.append(r)
        out.append(level)
    return out`,[['(1,(2,None,None),(3,None,None))','[[1],[2,3]]'],['None','[]'],['(9,None,(8,None,None))','[[9],[8]]']],'binary-tree-level-order-traversal'),
C('Validate a BST','Every node must satisfy bounds inherited from all ancestors, not just its immediate parent. This version uses strict order with no duplicates.','O(n) time, O(h) stack','valid_bst(t)','Return whether nested tuple tree t satisfies strict binary search tree ordering.','Pass allowed lower and upper bounds downward.',`def valid_bst(t):
    def check(node,lo,hi):
        if node is None: return True
        v,l,r=node
        return lo<v<hi and check(l,lo,v) and check(r,v,hi)
    return check(t,float('-inf'),float('inf'))`,[['(2,(1,None,None),(3,None,None))','True'],['(5,(1,None,None),(7,(4,None,None),None))','False'],['None','True']],'validate-binary-search-tree'),
C('Boss: tree diameter','The longest path through a node joins the deepest branch on each side. Combine heights and update a global maximum in one traversal.','O(n) time, O(h) stack','diameter(t)','Return the number of edges on the longest path in a nested tuple tree.','Depth counts nodes, so left depth plus right depth counts edges.',`def diameter(t):
    best=0
    def visit(node):
        nonlocal best
        if node is None: return 0
        l,r=visit(node[1]),visit(node[2])
        best=max(best,l+r)
        return 1+max(l,r)
    visit(t)
    return best`,[['(1,(2,(4,None,None),(5,None,None)),(3,None,None))','3'],['None','0'],['(1,None,None)','0']],'diameter-of-binary-tree','Easy')
]},
{world:'Heap Highlands', title:'Heaps & Priority Queues', kind:'peaks', grass:'#ffce84', level:'Intermediate', chapters:[
C('Priority queues','A min-heap exposes the smallest value at index zero, with push/pop in logarithmic time. heapify builds a heap in linear time.','O(n+k log n) time, O(n) space','smallest(nums,k)','Return the k smallest numbers in ascending order (0 <= k <= n).','Copy nums, heapify, then pop k times.',`import heapq
def smallest(nums,k):
    h=nums[:]
    heapq.heapify(h)
    return [heapq.heappop(h) for _ in range(k)]`,[['[4,1,7,2],2','[1,2]'],['[],0','[]'],['[3,3,1],3','[1,3,3]']],null,'Easy'),
C('Top K largest','Keep only the k largest candidates in a min-heap. When a larger candidate arrives, evict the smallest kept element.','O(n log k) time, O(k) space','kth_largest(nums,k)','Return kth largest element, counting duplicates; valid k.','Maintain a min-heap of at most k values.',`import heapq
def kth_largest(nums,k):
    h=[]
    for x in nums:
        heapq.heappush(h,x)
        if len(h)>k: heapq.heappop(h)
    return h[0]`,[['[3,2,1,5,6,4],2','5'],['[3,3,2],2','3'],['[-1],1','-1']],'kth-largest-element-in-an-array'),
C('Top K frequent','Count occurrences first, then select candidates using heap priority. For equal counts, the smaller number wins in this variant.','O(n + u log k) expected time, O(u+k) space','top_freq(nums,k)','Return k distinct values ordered by descending frequency then ascending value; valid k.','Use Counter and heapq.nsmallest with key (-count,value).',`from collections import Counter
import heapq
def top_freq(nums,k):
    c=Counter(nums)
    return heapq.nsmallest(k,c,key=lambda x:(-c[x],x))`,[['[1,1,1,2,2,3],2','[1,2]'],['[4,3],2','[3,4]'],['[],0','[]']],'top-k-frequent-elements'),
C('Boss: streaming median','Maintain a max-heap for the lower half and a min-heap for the upper half. Rebalance so the lower half has the same size or one extra.','O(n log n) time, O(n) space','medians(nums)','Return the running median after each insertion.','Use negatives to implement a max-heap.',`import heapq
def medians(nums):
    lo=[]; hi=[]; out=[]
    for x in nums:
        heapq.heappush(lo,-x)
        heapq.heappush(hi,-heapq.heappop(lo))
        if len(hi)>len(lo):
            heapq.heappush(lo,-heapq.heappop(hi))
        out.append(-lo[0] if len(lo)>len(hi) else (-lo[0]+hi[0])/2)
    return out`,[['[1,2,3,4]','[1,1.5,2,2.5]'],['[5,-1,3]','[5,2,3]'],['[]','[]']],'find-median-from-data-stream','Hard')
]},
{world:'Greedy Guild', title:'Greedy Algorithms & Intervals', kind:'forge', grass:'#fbbf65', level:'Intermediate', chapters:[
C('Stock profit','A greedy choice can be justified by maintaining a sufficient summary. For each sale day, its best buy day is the minimum earlier price.','O(n) time, O(1) space','profit(prices)','Return maximum profit from at most one buy and subsequent sale; zero if no profit.','Track minimum price so far.',`def profit(prices):
    low=float('inf'); best=0
    for p in prices:
        low=min(low,p)
        best=max(best,p-low)
    return best`,[['[7,1,5,3,6,4]','5'],['[7,6,4]','0'],['[]','0']],'best-time-to-buy-and-sell-stock','Easy'),
C('Merge intervals','Sort by start time. An interval only needs to compare against the most recently merged interval, since previous ones end earlier.','O(n log n) time, O(n) space','merge_intervals(items)','Merge closed overlapping or touching intervals. Return sorted lists [start,end].','Sort and extend the last end via max.',`def merge_intervals(items):
    out=[]
    for a,b in sorted(items):
        if out and a<=out[-1][1]:
            out[-1][1]=max(out[-1][1],b)
        else:
            out.append([a,b])
    return out`,[['[[1,3],[2,6],[8,10]]','[[1,6],[8,10]]'],['[[1,4],[4,5]]','[[1,5]]'],['[]','[]']],'merge-intervals'),
C('Interval scheduling','Choosing the earliest finishing compatible meeting leaves the most room for future meetings; an optimal schedule can exchange its first meeting for this one.','O(n log n) time, O(n) sorting space','max_meetings(items)','Return the largest number of non-overlapping half-open intervals (start < end).','Sort by ending times, accept when start >= last end.',`def max_meetings(items):
    end=float('-inf'); count=0
    for a,b in sorted(items,key=lambda x:x[1]):
        if a>=end:
            end=b; count+=1
    return count`,[['[(1,3),(2,4),(3,5)]','2'],['[]','0'],['[(0,10),(1,2),(2,3)]','2']],'non-overlapping-intervals'),
C('Jump game','The furthest reachable index summarizes every possible jump so far. If an index lies beyond that frontier, no earlier jump can reach it.','O(n) time, O(1) space','can_jump(nums)','Given nonnegative maximum jump lengths in a nonempty array, can you reach its last index?','Update the furthest reachable index for each reachable position.',`def can_jump(nums):
    far=0
    for i,x in enumerate(nums):
        if i>far: return False
        far=max(far,i+x)
    return True`,[['[2,3,1,1,4]','True'],['[3,2,1,0,4]','False'],['[0]','True']],'jump-game')
]},
{world:'Maze of Echoes', title:'Backtracking & Search Trees', kind:'loop', grass:'#c0a5ef', level:'Intermediate', chapters:[
C('Subsets','Backtracking explores choices then undoes them. At each input position either include the element or skip it. This yields 2^n subsets.','O(n·2^n) time/output, O(n) stack','subsets(nums)','Return all subsets of distinct nums, sorted lexicographically as lists.','Append a copy of the path when reaching the end.',`def subsets(nums):
    out=[]
    def visit(i,path):
        if i==len(nums):
            out.append(path[:]); return
        visit(i+1,path)
        path.append(nums[i])
        visit(i+1,path)
        path.pop()
    visit(0,[])
    return sorted(out)`,[['[1,2]','[[],[1],[1,2],[2]]'],['[]','[[]]'],['[3]','[[],[3]]']],'subsets'),
C('Permutations','Unlike subsets, permutations choose one unused element at every level. Copy the path when all elements have been chosen.','O(n·n!) time/output, O(n) stack and path','permutations(nums)','Return all permutations of distinct nums in lexicographic order.','Keep a set of used indices.',`def permutations(nums):
    out=[]
    def dfs(path,used):
        if len(path)==len(nums):
            out.append(path[:]); return
        for i,x in enumerate(nums):
            if i not in used:
                used.add(i); path.append(x)
                dfs(path,used)
                path.pop(); used.remove(i)
    dfs([],set())
    return sorted(out)`,[['[1,2]','[[1,2],[2,1]]'],['[]','[[]]'],['[2,1,3]','[[1,2,3],[1,3,2],[2,1,3],[2,3,1],[3,1,2],[3,2,1]]']],'permutations'),
C('Combination sum','Use a start index to prevent duplicate orderings. Positive candidates allow pruning whenever the remaining target becomes negative.','Exponential time/output, O(target/minimum) recursion depth','combinations(nums,target)','Distinct positive candidates. Return sorted unique combinations summing to target; reuse candidates freely.','Sort candidates; recurse at the same index to reuse a number.',`def combinations(nums,target):
    nums=sorted(nums); out=[]
    def dfs(i,left,path):
        if left==0:
            out.append(path[:]); return
        for j in range(i,len(nums)):
            if nums[j]>left: break
            path.append(nums[j])
            dfs(j,left-nums[j],path)
            path.pop()
    dfs(0,target,[])
    return sorted(out)`,[['[2,3,6,7],7','[[2,2,3],[7]]'],['[2],1','[]'],['[2],0','[[]]']],'combination-sum'),
C('Boss: word search','Explore neighbouring cells with matching characters, but never reuse a cell within a path. Undo visited marks when a path fails.','O(RC·4^L) upper-bound time, O(L) stack/visited','word_search(board,word)','Return whether word can be formed by orthogonally adjacent cells without reuse. Board is rectangular; empty word is true.','DFS from every cell, using a set of visited coordinates.',`def word_search(board,word):
    if not word: return True
    if not board or not board[0]: return False
    r,c=len(board),len(board[0])
    seen=set()
    def dfs(i,j,k):
        if k==len(word): return True
        if not (0<=i<r and 0<=j<c) or (i,j) in seen or board[i][j]!=word[k]:
            return False
        seen.add((i,j))
        ok=any(dfs(i+a,j+b,k+1) for a,b in [(1,0),(-1,0),(0,1),(0,-1)])
        seen.remove((i,j))
        return ok
    return any(dfs(i,j,0) for i in range(r) for j in range(c))`,[["['ABCE','SFCS','ADEE'],'ABCCED'","True"],["['AB'],'ABA'","False"],["[] ,''","True"]],'word-search')
]},
{world:'Graph Galaxy', title:'Graphs, BFS & DFS', kind:'orbit', grass:'#69bbef', level:'Intermediate', chapters:[
C('Graph representation','An adjacency list stores a vertex and its neighbors. An undirected edge must appear in both endpoint lists.','O(V+E) time and space','adjacency(n,edges)','Return sorted neighbor lists for vertices 0..n-1 in a simple undirected graph.','Make n independent lists and append both directions.',`def adjacency(n,edges):
    g=[[] for _ in range(n)]
    for a,b in edges:
        g[a].append(b); g[b].append(a)
    return [sorted(x) for x in g]`,[['3,[(0,2),(0,1)]','[[1,2],[0],[0]]'],['2,[]','[[],[]]'],['0,[]','[]']],null,'Easy'),
C('BFS shortest paths','For unweighted graphs, BFS visits vertices in nondecreasing distance from the start. Mark visited at enqueue time to avoid duplicate work.','O(V+E) time, O(V) additional space','distances(g,start)','Given adjacency lists and a valid start, return shortest distances to all vertices; -1 for unreachable.','Use deque and assign distances when enqueuing.',`from collections import deque
def distances(g,start):
    d=[-1]*len(g); d[start]=0
    q=deque([start])
    while q:
        u=q.popleft()
        for v in g[u]:
            if d[v]==-1:
                d[v]=d[u]+1
                q.append(v)
    return d`,[['[[1],[0,2],[1],[]],0','[0,1,2,-1]'],['[[]],0','[0]'],['[[1,2],[0,2],[0,1]],0','[0,1,1]']],null,'Easy'),
C('Connected components','DFS floods an entire connected component before starting another. In a grid, land cells connect through four directions.','O(RC) time, O(RC) space','islands(grid)','Given rectangular strings of 0 and 1, count connected land components using four directions.','Mark a cell when pushing it onto the DFS stack.',`def islands(grid):
    if not grid or not grid[0]: return 0
    r,c=len(grid),len(grid[0]); seen=set(); count=0
    for i in range(r):
        for j in range(c):
            if grid[i][j]=='0' or (i,j) in seen: continue
            count+=1; stack=[(i,j)]; seen.add((i,j))
            while stack:
                x,y=stack.pop()
                for a,b in [(1,0),(-1,0),(0,1),(0,-1)]:
                    u,v=x+a,y+b
                    if 0<=u<r and 0<=v<c and grid[u][v]=='1' and (u,v) not in seen:
                        seen.add((u,v)); stack.append((u,v))
    return count`,[["['110','010','001']","2"],["['000']","0"],["[]","0"]],'number-of-islands'),
C('Topological sort','In a directed acyclic graph, at least one remaining vertex has indegree zero. Repeatedly remove such vertices; a cycle prevents processing all vertices.','O(V+E) time and space','can_finish(n,edges)','Edges (a,b) mean a must be completed before b. Return whether all n tasks can be finished.','Use Kahn’s algorithm: indegrees and a queue.',`from collections import deque
def can_finish(n,edges):
    g=[[] for _ in range(n)]; d=[0]*n
    for a,b in edges:
        g[a].append(b); d[b]+=1
    q=deque(i for i in range(n) if d[i]==0)
    done=0
    while q:
        u=q.popleft(); done+=1
        for v in g[u]:
            d[v]-=1
            if d[v]==0: q.append(v)
    return done==n`,[['2,[(0,1)]','True'],['2,[(0,1),(1,0)]','False'],['0,[]','True']],'course-schedule'),
C('Boss: Dijkstra','With nonnegative edge weights, the smallest tentative distance popped from a heap is final if it matches the current best distance. Relax outgoing edges.','O((V+E) log(V+E)) time, O(V+E) space','dijkstra(g,start)','g[u] contains (neighbor, nonnegative weight) pairs. Return shortest distances or -1 when unreachable.','Ignore outdated heap entries.',`import heapq
def dijkstra(g,start):
    d=[float('inf')]*len(g); d[start]=0
    h=[(0,start)]
    while h:
        cost,u=heapq.heappop(h)
        if cost!=d[u]: continue
        for v,w in g[u]:
            if cost+w<d[v]:
                d[v]=cost+w
                heapq.heappush(h,(d[v],v))
    return [x if x!=float('inf') else -1 for x in d]`,[['[[(1,4),(2,1)],[],[(1,2)],[]],0','[0,3,1,-1]'],['[[]],0','[0]'],['[[(1,0)],[]],0','[0,0]']],'network-delay-time')
]},
{world:'Union Underworld', title:'Advanced Graphs & Disjoint Sets', kind:'cavern', grass:'#aab7ff', level:'Advanced', chapters:[
C('Union find','Disjoint-set union maintains component representatives. Path compression shortens future finds; union by size bounds tree height.','Near-linear O((V+E) α(V)) time, O(V) space','components(n,edges)','Return number of connected components after adding undirected edges among n vertices.','Find roots, merge smaller component into larger.',`def components(n,edges):
    p=list(range(n)); size=[1]*n; count=n
    def find(x):
        while p[x]!=x:
            p[x]=p[p[x]]; x=p[x]
        return x
    for a,b in edges:
        a,b=find(a),find(b)
        if a==b: continue
        if size[a]<size[b]: a,b=b,a
        p[b]=a; size[a]+=size[b]; count-=1
    return count`,[['5,[(0,1),(1,2),(3,4)]','2'],['3,[(0,1),(1,0)]','2'],['0,[]','0']],'number-of-connected-components-in-an-undirected-graph'),
C('Minimum spanning tree','Kruskal sorts edges by weight and accepts the next edge joining distinct components. The cut property justifies each choice.','O(E log E + V) time, O(V+E) space','mst(n,edges)','Given undirected (u,v,weight) edges, return minimum spanning tree weight, or -1 if disconnected. n >= 1.','Reuse union-find and count accepted edges.',`def mst(n,edges):
    p=list(range(n)); size=[1]*n
    def find(x):
        while p[x]!=x:
            p[x]=p[p[x]]; x=p[x]
        return x
    ans=used=0
    for a,b,w in sorted(edges,key=lambda x:x[2]):
        a,b=find(a),find(b)
        if a==b: continue
        if size[a]<size[b]: a,b=b,a
        p[b]=a; size[a]+=size[b]
        ans+=w; used+=1
    return ans if used==n-1 else -1`,[['3,[(0,1,5),(0,2,1),(1,2,2)]','3'],['3,[(0,1,1)]','-1'],['1,[]','0']],null),
C('Bellman-Ford','Relax all edges repeatedly; shortest simple paths use at most V-1 edges. Negative weights are permitted, and another successful relaxation signals a reachable negative cycle.','O(VE) time, O(V) space','bellman(n,edges,start)','Directed (u,v,weight) edges. Return distances, None for unreachable vertices, or None overall for a reachable negative cycle.','Relax n-1 times then inspect one more pass.',`def bellman(n,edges,start):
    d=[float('inf')]*n; d[start]=0
    for _ in range(n-1):
        for u,v,w in edges:
            if d[u]+w<d[v]: d[v]=d[u]+w
    if any(d[u]+w<d[v] for u,v,w in edges): return None
    return [None if x==float('inf') else x for x in d]`,[['3,[(0,1,4),(1,2,-2)],0','[0,4,2]'],['2,[(0,1,-1),(1,0,-1)],0','None'],['2,[],0','[0,None]']],null),
C('Bipartite graphs','A graph is bipartite exactly when its vertices can be two-coloured so that every edge joins opposite colours. BFS each disconnected component.','O(V+E) time, O(V) space','bipartite(g)','Determine whether an undirected adjacency-list graph is bipartite.','Color unvisited neighbors with 1-color[u].',`from collections import deque
def bipartite(g):
    color=[-1]*len(g)
    for start in range(len(g)):
        if color[start]!=-1: continue
        color[start]=0; q=deque([start])
        while q:
            u=q.popleft()
            for v in g[u]:
                if color[v]==color[u]: return False
                if color[v]==-1:
                    color[v]=1-color[u]; q.append(v)
    return True`,[['[[1],[0,2],[1]]','True'],['[[1,2],[0,2],[0,1]]','False'],['[]','True']],'is-graph-bipartite')
]},
{world:'Dynamic Dominion', title:'Dynamic Programming', kind:'castle', grass:'#ed96e8', level:'Advanced', chapters:[
C('One-dimensional DP','Dynamic programming reuses answers to overlapping subproblems. If the last step is size 1 or 2, the number of ways is the sum of the previous two answers.','O(n) time, O(1) space','stairs(n)','Return number of ways to climb n steps using one or two steps at a time; n >= 0.','Start with dp[0]=dp[1]=1 and keep two values.',`def stairs(n):
    a=b=1
    for _ in range(n):
        a,b=b,a+b
    return a`,[['5','8'],['0','1'],['2','2']],'climbing-stairs','Easy'),
C('House robber','The optimal choice at an index is either skipping it (previous optimum) or taking it and adding the optimum two positions back.','O(n) time, O(1) space','rob(nums)','Return maximum sum of non-adjacent nonnegative values; choose none if empty.','Keep two previous states.',`def rob(nums):
    a=b=0
    for x in nums:
        a,b=b,max(b,a+x)
    return b`,[['[2,7,9,3,1]','12'],['[]','0'],['[9]','9']],'house-robber'),
C('Unbounded knapsack','For each target amount, try using one coin from each denomination. Positive coin values make smaller amounts already solved.','O(amount·k) time, O(amount) space','min_coins(coins,amount)','Positive coin denominations, unlimited reuse; return fewest coins to reach nonnegative amount or -1.','Initialize unreachable dp entries to amount+1.',`def min_coins(coins,amount):
    dp=[0]+[amount+1]*amount
    for a in range(1,amount+1):
        for c in coins:
            if c<=a: dp[a]=min(dp[a],dp[a-c]+1)
    return dp[amount] if dp[amount]<=amount else -1`,[['[1,2,5],11','3'],['[2],3','-1'],['[],0','0']],'coin-change'),
C('0/1 knapsack','Each item may be taken once. Updating capacity in descending order ensures the source state has not used the current item.','O(nW) time, O(W) space','knapsack(items,W)','Items are (positive weight,value) tuples. Return max value with weight <= W; choosing none allowed.','Loop capacity backward for each item.',`def knapsack(items,W):
    dp=[0]*(W+1)
    for w,v in items:
        for c in range(W,w-1,-1):
            dp[c]=max(dp[c],dp[c-w]+v)
    return dp[W]`,[['[(2,3),(3,4),(4,5)],5','7'],['[(1,10)],3','10'],['[],5','0']],null),
C('Grid DP','Paths to a cell can arrive from above or from the left. Since no moves go backwards, process cells row by row.','O(RC) time, O(C) space','unique_paths(r,c)','Count paths from top-left to bottom-right in a positive r by c grid, moving only right/down.','Initialize first row to ones and update left to right.',`def unique_paths(r,c):
    dp=[1]*c
    for _ in range(1,r):
        for j in range(1,c):
            dp[j]+=dp[j-1]
    return dp[-1]`,[['3,7','28'],['1,4','1'],['2,2','2']],'unique-paths'),
C('Longest common subsequence','For matching last characters, extend the best shorter subsequence. Otherwise skip one character from either string and take the larger answer.','O(nm) time, O(m) space','lcs(a,b)','Return length of a longest common subsequence (characters need not be contiguous).','Use one previous and one current row.',`def lcs(a,b):
    prev=[0]*(len(b)+1)
    for x in a:
        cur=[0]
        for j,y in enumerate(b,1):
            cur.append(prev[j-1]+1 if x==y else max(prev[j],cur[-1]))
        prev=cur
    return prev[-1]`,[["'abcde','ace'","3"],["'abc','def'","0"],["'','a'","0"]],'longest-common-subsequence'),
C('Boss: longest increasing subsequence','Maintain the minimum possible tail for every attainable subsequence length. Replacing a tail never prevents a future extension.','O(n log n) time, O(n) space','lis(nums)','Return the length of the longest strictly increasing subsequence.','Use bisect_left to find the first tail >= x.',`from bisect import bisect_left
def lis(nums):
    tails=[]
    for x in nums:
        i=bisect_left(tails,x)
        if i==len(tails): tails.append(x)
        else: tails[i]=x
    return len(tails)`,[['[10,9,2,5,3,7,101,18]','4'],['[2,2,2]','1'],['[]','0']],'longest-increasing-subsequence')
]},
{world:'Cipher Ruins', title:'Tries, String Algorithms & Bitwise Math', kind:'cavern', grass:'#80ddc9', level:'Advanced', chapters:[
C('Tries','A trie stores prefixes as shared paths. A terminal marker distinguishes an entire word from a prefix of another word.','O(total characters) build, O(query length) lookup','prefix_counts(words,queries)','Build a trie and return how many words start with each query. Duplicates count separately.','Store a prefix count at each node (including root).',`def prefix_counts(words,queries):
    root={'#':0}
    for word in words:
        node=root; node['#']+=1
        for ch in word:
            node=node.setdefault(ch,{'#':0})
            node['#']+=1
    out=[]
    for q in queries:
        node=root
        for ch in q:
            node=node.get(ch,{})
        out.append(node.get('#',0))
    return out`,[["['apple','app','ape'],['ap','app','x']","[3,2,0]"],["['a','a'],['','a']","[2,2]"],["[],['a']","[0]"]],null),
C('KMP pattern matching','A prefix table records the longest proper prefix that is also a suffix. On mismatch, fall back using the table without rechecking matched input.','O(n+m) time, O(m) space','find_pattern(text,pat)','Return first index of pat in text, -1 if missing; empty pattern returns 0.','Compute longest prefix-suffix lengths for the pattern.',`def find_pattern(text,pat):
    if not pat: return 0
    lps=[0]*len(pat); j=0
    for i in range(1,len(pat)):
        while j and pat[i]!=pat[j]: j=lps[j-1]
        if pat[i]==pat[j]: j+=1
        lps[i]=j
    j=0
    for i,ch in enumerate(text):
        while j and ch!=pat[j]: j=lps[j-1]
        if ch==pat[j]: j+=1
        if j==len(pat): return i-j+1
    return -1`,[["'mississippi','issip'","4"],["'aaaa','aaab'","-1"],["'abc',''","0"]],'find-the-index-of-the-first-occurrence-in-a-string'),
C('XOR and bit cancellation','XOR cancels equal operands (x ^ x = 0) and zero is its identity. Associativity allows cancellation regardless of input order.','O(n) time, O(1) space','single(nums)','Every integer appears twice except one; return the unique integer.','XOR all the numbers together.',`def single(nums):
    ans=0
    for x in nums: ans^=x
    return ans`,[['[4,1,2,1,2]','4'],['[1]','1'],['[-2,3,3]','-2']],'single-number','Easy'),
C('Bit masks','For a nonnegative integer, n & (n-1) clears its lowest set bit. Count how many iterations reach zero.','O(number of set bits) iterations, O(1) extra integer variables','popcount(n)','Return the number of one bits in a nonnegative integer.','Clear the bottom set bit at each iteration.',`def popcount(n):
    ans=0
    while n:
        n &= n-1
        ans+=1
    return ans`,[['11','3'],['0','0'],['128','1']],'number-of-1-bits','Easy'),
C('Euclidean algorithm','gcd(a,b) equals gcd(b,a mod b). Each iteration reduces the second argument and preserves the common divisors.','O(log min(a,b)) iterations for positive a,b, O(1) space','gcd(a,b)','Return nonnegative greatest common divisor, including gcd(0,0)=0.','Use absolute values and loop while b is nonzero.',`def gcd(a,b):
    a,b=abs(a),abs(b)
    while b: a,b=b,a%b
    return a`,[['48,18','6'],['0,7','7'],['-12,8','4']],null,'Easy'),
C('Prime sieve','Mark multiples of each prime starting at its square: smaller multiples have already been marked.','O(n log log n) time, O(n) space','primes(n)','Return all primes strictly smaller than nonnegative n.','Initialize flags and mark composite multiples.',`def primes(n):
    flags=[True]*n
    p=2
    while p*p<n:
        if flags[p]:
            for j in range(p*p,n,p): flags[j]=False
        p+=1
    return [i for i in range(2,n) if flags[i]]`,[['10','[2,3,5,7]'],['2','[]'],['20','[2,3,5,7,11,13,17,19]']],'count-primes')
]},
{world:'Range Reactor', title:'Fenwick Trees, Segment Trees & Matrix Patterns', kind:'orbit', grass:'#ff9878', level:'Advanced', chapters:[
C('Matrix traversal','Traverse the outer rectangle in four directions, then shrink its boundaries. Check the remaining bounds before traversing the bottom and left edges.','O(RC) time, O(1) extra space excluding output','spiral(mat)','Return rectangular matrix values in clockwise spiral order.','Maintain top, bottom, left, right boundaries.',`def spiral(mat):
    if not mat or not mat[0]: return []
    t,b,l,r=0,len(mat)-1,0,len(mat[0])-1
    out=[]
    while t<=b and l<=r:
        for j in range(l,r+1): out.append(mat[t][j])
        t+=1
        for i in range(t,b+1): out.append(mat[i][r])
        r-=1
        if t<=b:
            for j in range(r,l-1,-1): out.append(mat[b][j])
            b-=1
        if l<=r:
            for i in range(b,t-1,-1): out.append(mat[i][l])
            l+=1
    return out`,[['[[1,2,3],[4,5,6],[7,8,9]]','[1,2,3,6,9,8,7,4,5]'],['[[1],[2]]','[1,2]'],['[]','[]']],'spiral-matrix'),
C('Fenwick tree','A binary indexed tree stores partial sums in ranges determined by the lowest set bit of an index. Updates and prefix queries jump between these ranges.','O((n+q) log n) time, O(n) space','fenwick(nums,ops)','Process ("add",index,delta) and ("sum",end) commands; sum is over indices [0,end). Return sums.','Use a one-based internal array and i & -i.',`def fenwick(nums,ops):
    n=len(nums); bit=[0]*(n+1)
    def add(i,x):
        i+=1
        while i<=n:
            bit[i]+=x; i+=i&-i
    def prefix(i):
        s=0
        while i:
            s+=bit[i]; i-=i&-i
        return s
    for i,x in enumerate(nums): add(i,x)
    out=[]
    for op in ops:
        if op[0]=='add': add(op[1],op[2])
        else: out.append(prefix(op[1]))
    return out`,[["[1,2,3],[('sum',3),('add',1,5),('sum',2)]","[6,8]"],["[],[('sum',0)]","[0]"],["[5],[('add',0,-2),('sum',1)]","[3]"]],'range-sum-query-mutable'),
C('Segment tree','A segment tree stores an aggregate for each interval. Updating one leaf recomputes its ancestors; a range query combines disjoint canonical intervals.','O(n + q log n) time, O(n) space','range_min(nums,ops)','Nonempty list. Process ("set",i,val) and ("min",l,r) over nonempty half-open ranges. Return minima.','Use iterative tree with leaves at offsets n through 2n-1.',`def range_min(nums,ops):
    n=len(nums); tree=[0]*n+nums[:]
    for i in range(n-1,0,-1): tree[i]=min(tree[2*i],tree[2*i+1])
    out=[]
    for op,l,r in ops:
        if op=='set':
            p=l+n; tree[p]=r
            while p>1:
                p//=2; tree[p]=min(tree[2*p],tree[2*p+1])
        else:
            l+=n; r+=n; best=float('inf')
            while l<r:
                if l%2: best=min(best,tree[l]); l+=1
                if r%2: r-=1; best=min(best,tree[r])
                l//=2; r//=2
            out.append(best)
    return out`,[["[4,2,7],[('min',0,3),('set',1,9),('min',0,3)]","[2,4]"],["[1],[('min',0,1)]","[1]"],["[3,-2,5],[('min',1,3)]","[-2]"]],null,'Hard'),
C('Boss: maximum subarray','Kadane’s algorithm keeps the best sum of a subarray ending at the current element. Start over if extending the previous subarray is worse.','O(n) time, O(1) space','max_subarray(nums)','Return maximum sum of a nonempty contiguous subarray. nums is nonempty.','Initialize both current and best to the first element.',`def max_subarray(nums):
    curr=best=nums[0]
    for i in range(1,len(nums)):
        x=nums[i]
        curr=max(x,curr+x)
        best=max(best,curr)
    return best`,[['[-2,1,-3,4,-1,2,1,-5,4]','6'],['[-3,-1,-2]','-1'],['[5]','5']],'maximum-subarray')
]}
]

// Additional interview patterns are placed before each world's boss where applicable.
const extend = (world, ...chapters) => {
  const list = campaign.find(w=>w.world===world).chapters
  const boss = list.findIndex(c=>c.title.startsWith('Boss:'))
  list.splice(boss<0?list.length:boss,0,...chapters)
}
extend('Array Archipelago',
C('Group anagrams','Anagrams share the same sorted character signature. A hash map groups words by signature without pairwise comparisons.','O(n·k log k) time, O(nk) space','group_anagrams(words)','Return anagram groups, sorting each group and the outer list lexicographically.','Use a tuple of sorted characters as the dictionary key.',`def group_anagrams(words):
    groups={}
    for word in words:
        key=tuple(sorted(word))
        groups.setdefault(key,[]).append(word)
    return sorted(sorted(g) for g in groups.values())`,[["['eat','tea','tan','ate','nat','bat']","[['ate','eat','tea'],['bat'],['nat','tan']]"],["[]","[]"],["['','']","[['','']]"]],'group-anagrams'),
C('Subarray sum equals K','If the current prefix sum is S, any earlier prefix S-k gives a subarray summing to k. Count all matching earlier prefixes, including the initial zero.','O(n) expected time and space','subarray_sum(nums,k)','Return number of contiguous nonempty subarrays whose sum equals k.','Keep a frequency map of prefix sums.',`def subarray_sum(nums,k):
    freq={0:1}; total=ans=0
    for x in nums:
        total+=x
        ans+=freq.get(total-k,0)
        freq[total]=freq.get(total,0)+1
    return ans`,[['[1,1,1],2','2'],['[1,-1,0],0','3'],['[],0','0']],'subarray-sum-equals-k'))
extend('Pointer Peaks',
C('Three Sum','Sort first, fix one value, then use opposite pointers to find its negative complement. Skip duplicated values so each triple is unique.','O(n²) time, O(n) sorted copy excluding output','three_sum(nums)','Return all distinct sorted triples of values summing to zero, in lexicographic order.','Skip equal fixed values and skip duplicates after a match.',`def three_sum(nums):
    a=sorted(nums); out=[]
    for i in range(len(a)-2):
        if i and a[i]==a[i-1]: continue
        l,r=i+1,len(a)-1
        while l<r:
            s=a[i]+a[l]+a[r]
            if s<0: l+=1
            elif s>0: r-=1
            else:
                out.append([a[i],a[l],a[r]])
                l+=1; r-=1
                while l<r and a[l]==a[l-1]: l+=1
                while l<r and a[r]==a[r+1]: r-=1
    return out`,[['[-1,0,1,2,-1,-4]','[[-1,-1,2],[-1,0,1]]'],['[0,0,0,0]','[[0,0,0]]'],['[1,2]','[]']],'3sum'))
extend('Sorting Sands',
C('Quicksort partitioning','Partition around a pivot into smaller, equal and larger values; recursively sort the outer groups. Balanced partitions are fast but poor pivot choices can become quadratic.','O(n log n) average, O(n²) worst time and allocation for this copy-based implementation','quick_sort(nums)','Return a sorted copy using quicksort partitioning.','Choose a middle pivot and build three groups.',`def quick_sort(nums):
    if len(nums)<2: return nums[:]
    p=nums[len(nums)//2]
    return quick_sort([x for x in nums if x<p])+[x for x in nums if x==p]+quick_sort([x for x in nums if x>p])`,[['[9,2,2,1]','[1,2,2,9]'],['[]','[]'],['[-2,0,-3]','[-3,-2,0]']],null),
C('Search a rotated array','A rotated sorted array with distinct values has at least one sorted half at each midpoint. Search the sorted half if the target falls in its boundaries.','O(log n) time, O(1) space','rotated_search(nums,target)','Find target in a rotated ascending array of distinct integers, returning its index or -1.','Identify the sorted half using nums[l] <= nums[m].',`def rotated_search(nums,target):
    l,r=0,len(nums)-1
    while l<=r:
        m=(l+r)//2
        if nums[m]==target: return m
        if nums[l]<=nums[m]:
            if nums[l]<=target<nums[m]: r=m-1
            else: l=m+1
        else:
            if nums[m]<target<=nums[r]: l=m+1
            else: r=m-1
    return -1`,[['[4,5,6,7,0,1,2],0','4'],['[1],0','-1'],['[5,1,3],5','0']],'search-in-rotated-sorted-array'))
extend('Stack Sanctum',
C('Min stack','For every element, store the minimum of the stack up to that element. Removing the top automatically restores the previous minimum.','O(n) time, O(n) space for stack','min_stack(ops)','Process integers as push, "pop" to remove, "min" to report minimum or None when empty. Pop on empty does nothing.','Store (value,min_so_far) pairs.',`def min_stack(ops):
    stack=[]; out=[]
    for op in ops:
        if op=='pop':
            if stack: stack.pop()
        elif op=='min':
            out.append(stack[-1][1] if stack else None)
        else:
            stack.append((op,min(op,stack[-1][1]) if stack else op))
    return out`,[["[3,1,2,'min','pop','pop','min']","[1,3]"],["['min','pop']","[None]"],["[0,-1,'min']","[-1]"]],'min-stack'))
extend('Linkwood',
C('Merge sorted lists','A merge repeatedly takes the smaller head from two sorted chains. Relinking nodes can avoid allocating new data nodes.','O(n+m) time, O(n+m) adapter/output space','merge_sorted(a,b)','Return sorted merge of two sorted input lists; practise the same two-head decision used for linked lists.','Advance the pointer whose value was chosen.',`def merge_sorted(a,b):
    i=j=0; out=[]
    while i<len(a) and j<len(b):
        if a[i]<=b[j]: out.append(a[i]); i+=1
        else: out.append(b[j]); j+=1
    return out+a[i:]+b[j:]`,[['[1,2,4],[1,3,4]','[1,1,2,3,4,4]'],['[],[1]','[1]'],['[],[]','[]']],'merge-two-sorted-lists','Easy'))
extend('Timber Temple',
C('Lowest common ancestor','For a binary tree with unique values, if two recursive returns are nonempty, their ancestor is the first node connecting the two targets.','O(n) time, O(h) stack','lca(t,a,b)','Both unique target values exist in nested tuple tree t. Return the lowest common ancestor value.','Return the node when one of the values matches; otherwise combine child results.',`def lca(t,a,b):
    def visit(node):
        if node is None: return None
        v,l,r=node
        if v in (a,b): return v
        x,y=visit(l),visit(r)
        return v if x is not None and y is not None else (x if x is not None else y)
    return visit(t)`,[['(3,(5,None,None),(1,None,None)),5,1','3'],['(2,(1,None,None),None),2,1','2'],['(0,(1,None,None),(2,None,None)),1,2','0']],'lowest-common-ancestor-of-a-binary-tree'))
extend('Union Underworld',
C('All-pairs shortest paths','Floyd-Warshall considers each vertex as a possible intermediate point, relaxing every source-destination distance pair.','O(V³) time, O(V²) space','all_paths(n,edges)','Directed nonnegative weighted edges. Return matrix of pairwise shortest distances, -1 for unreachable.','Initialize diagonal to 0, then iterate through k,i,j.',`def all_paths(n,edges):
    d=[[float('inf')]*n for _ in range(n)]
    for i in range(n): d[i][i]=0
    for a,b,w in edges: d[a][b]=min(d[a][b],w)
    for k in range(n):
        for i in range(n):
            for j in range(n):
                d[i][j]=min(d[i][j],d[i][k]+d[k][j])
    return [[-1 if x==float('inf') else x for x in row] for row in d]`,[['3,[(0,1,2),(1,2,3)]','[[0,2,5],[-1,0,3],[-1,-1,0]]'],['1,[]','[[0]]'],['0,[]','[]']],null,'Hard'))
extend('Dynamic Dominion',
C('Word break','A prefix can be segmented if some previous reachable boundary is followed by a dictionary word. Reuse decisions on prefixes.','O(n·sum of word lengths) time, O(n) space','word_break(s,words)','Return whether s can be concatenated from any number of nonempty dictionary words.','dp[0] is true; check words that can end at each position.',`def word_break(s,words):
    dp=[True]+[False]*len(s)
    for i in range(1,len(s)+1):
        dp[i]=any(i>=len(w) and dp[i-len(w)] and s.startswith(w,i-len(w)) for w in words)
    return dp[-1]`,[["'leetcode',['leet','code']","True"],["'catsandog',['cats','dog','sand','and','cat']","False"],["'',[]","True"]],'word-break'),
C('Edit distance','The minimum edit distance between prefixes is found by choosing insertion, deletion or substitution; matching characters need no operation.','O(nm) time, O(m) space','edit_distance(a,b)','Return minimum number of single-character insertions, deletions and substitutions to turn a into b.','Initialize empty-string distances and update row by row.',`def edit_distance(a,b):
    prev=list(range(len(b)+1))
    for i,x in enumerate(a,1):
        cur=[i]
        for j,y in enumerate(b,1):
            cur.append(prev[j-1] if x==y else 1+min(cur[-1],prev[j],prev[j-1]))
        prev=cur
    return prev[-1]`,[["'horse','ros'","3"],["'','abc'","3"],["'abc','abc'","0"]],'edit-distance','Hard'))
extend('Cipher Ruins',
C('Fast exponentiation','When the exponent is even, square the base and halve the exponent. When it is odd, multiply the answer by the current base before halving.','O(log exponent) multiplications, O(1) additional integer variables','mod_power(x,n,m)','Return x^n modulo positive m, for n >= 0, without using built-in pow.','Use binary exponentiation and take modulus after every multiplication.',`def mod_power(x,n,m):
    ans=1%m; x%=m
    while n:
        if n&1: ans=ans*x%m
        x=x*x%m; n//=2
    return ans`,[['2,10,1000','24'],['5,0,1','0'],['-2,3,5','2']],null,'Easy'))
export const expansionWorlds = Object.fromEntries(campaign.map((w,i)=>{
  const wid=i+6
  return [wid,w.chapters.map((c,j)=>{
    const id=j+1
    const name=c.signature.split('(')[0]
    const [args,expected]=c.cases[0]
    const label= c.title.startsWith('Boss:') ? 'Boss battle' : 'Quest'
    return {id,slug:name.replaceAll('_','-'),title:c.title,minutes:c.difficulty==='Hard'?18:12,
      intro:c.concept, complexity:c.complexity,
      sections:[
        {heading:'The pattern',body:[c.concept,c.hint]},
        {heading:'Worked example',body:[`Input: \`${args}\`. Expected result: \`${expected}\`.`],code:c.solution+'\n\nprint('+name+'('+args+'))',output:outputs[name], collapsible:true},
        {heading:'Complexity',body:[c.complexity,'The checks compare returned values; they do not enforce asymptotic complexity or a particular implementation. Aim for the stated complexity.']}
      ],
      takeaways:[c.hint,c.complexity],
      exercises:[{id:`${wid}-${id}-a`,title:label+': '+c.title.replace('Boss: ',''),prompt:`Implement \`${c.signature}\`. ${c.prompt}`,
        starter:`def ${c.signature}:\n    # Your code here\n    pass\n\n# Try: print(${name}(${args}))\n`,hint:c.hint,solution:c.solution, difficulty:c.difficulty,lc:c.lc,complexity:c.complexity,
        checks:c.cases.map(([a,e],k)=>({type:'assert',label:`Test ${k+1}: ${name}(${a})`,code:returns(name,`${name}(${a})`,e)}))
      }]
    }
  })]
}))
