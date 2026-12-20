import { returns } from './lessons/helpers.js'

// Original practice prompts and fixtures. Related problem links are references, not copied statements.
function q(lc, title, worldId, pattern, difficulty, signature, prompt, hint, complexity, body, cases) {
  const name = signature.split('(')[0]
  return {id:'arena-'+lc, lc, title, topic:title, worldId, pattern, difficulty, prompt, hint, complexity,
    examples:cases.slice(0,2).map(([args,expected])=>({call:name+'('+args+')',expected})),
    starter:'def '+signature+':\n    # Your code here\n    pass\n',
    solution:'def '+signature+':\n'+body.split('\n').map(l=>'    '+l).join('\n'),
    checks:cases.map(([args,expected],i)=>({type:'assert',label:'Case '+(i+1),code:returns(name,name+'('+args+')',expected)}))}
}
export const extraQuestions = [
q('richest-customer-wealth','Largest energy vault',8,'arrays','Easy','wealth(accounts)','Return the largest row sum, or 0 if there are no rows. Rows contain nonnegative integers.','Scan once and retain the best row total.','O(total cells) time · O(1) auxiliary',`best=0
for row in accounts:
    best=max(best,sum(row))
return best`,[['[[1,3],[2,4]]','6'],['[]','0'],['[[9]]','9']]),
q('powx-n','Recursive power',7,'recursion','Medium','power(x, n)','Return x raised to integer n, with x nonzero for negative n.','Divide exponent by two; square the half result.','O(log |n|) calls · O(log |n|) stack',`if n<0: return 1/power(x,-n)
if n==0: return 1
half=power(x,n//2)
return half*half*(x if n%2 else 1)`,[['2,10','1024'],['2,-3','0.125'],['8,0','1']]),

q('running-sum-of-1d-array','Cumulative energy',8,'prefix','Easy','running(nums)','Return a list of cumulative totals: each position includes every number up to and including itself.','Carry a running total.','O(n) time · O(n) output',`out = []
total = 0
for x in nums:
    total += x
    out.append(total)
return out`,[['[3, -1, 4]','[3, 2, 6]'],['[]','[]'],['[0, 0, 1]','[0, 0, 1]']]),
q('majority-element','Majority vote',8,'arrays','Easy','majority(nums)','Return the value occurring more than half the time. A majority is guaranteed and nums is nonempty.','Cancel pairs of different values.','O(n) time · O(1) space',`count = 0
candidate = None
for x in nums:
    if count == 0:
        candidate = x
    count += 1 if x == candidate else -1
return candidate`,[['[2,1,2]','2'],['[7]','7'],['[1,2,3,3,3]','3']]),
q('first-unique-character-in-a-string','First unique rune',8,'hash','Easy','first_unique(s)','Return the index of the first character appearing exactly once, or -1.','Count first, then scan in order.','O(n) time · O(k) space',`from collections import Counter
freq = Counter(s)
return next((i for i,c in enumerate(s) if freq[c] == 1), -1)`,[["'pepper'",'5'],["'aabb'",'-1'],["''",'-1']]),
q('intersection-of-two-arrays','Shared crystals',8,'hash','Easy','intersection(a, b)','Return sorted distinct values present in both lists.','Intersect two sets.','O(n+m+k log k) time',`return sorted(set(a) & set(b))`,[['[2,2,3], [4,2]','[2]'],['[], [1]','[]'],['[3,1], [1,3]','[1,3]']]),
q('missing-number','Missing tile',8,'bits','Easy','missing(nums)','The list contains distinct values from 0 through len(nums), with one absent. Return it.','XOR all expected and actual values.','O(n) time · O(1) space',`ans = len(nums)
for i,x in enumerate(nums):
    ans ^= i ^ x
return ans`,[['[0,1,3]','2'],['[1]','0'],['[]','0']]),
q('move-zeroes','Move empty tiles',9,'two-pointers','Easy','move_zeroes(nums)','Return the numbers with all zeroes moved to the end, preserving nonzero order.','Use a write pointer.','O(n) time · O(n) output',`a = nums[:]
w = 0
for x in nums:
    if x != 0:
        a[w] = x
        w += 1
a[w:] = [0]*(len(a)-w)
return a`,[['[0,2,0,5]','[2,5,0,0]'],['[0]','[0]'],['[3,2]','[3,2]']]),
q('squares-of-a-sorted-array','Sorted squares',9,'two-pointers','Easy','squares(nums)','Given ascending integers, return their squares in ascending order.','Largest square is at an end.','O(n) time · O(n) output',`a = [0]*len(nums)
l,r = 0,len(nums)-1
for i in range(r,-1,-1):
    if abs(nums[l]) > abs(nums[r]):
        a[i] = nums[l]**2
        l += 1
    else:
        a[i] = nums[r]**2
        r -= 1
return a`,[['[-4,-1,0,3]','[0,1,9,16]'],['[]','[]'],['[-2,-1]','[1,4]']]),
q('two-sum-ii-input-array-is-sorted','Sorted target pair',9,'two-pointers','Medium','pair(nums, target)','Given a sorted list and exactly one valid pair, return its two zero-based indices in ascending order.','Compare sum at the ends.','O(n) time · O(1) space',`l,r = 0,len(nums)-1
while l < r:
    s = nums[l]+nums[r]
    if s == target:
        return [l,r]
    if s < target:
        l += 1
    else:
        r -= 1`,[['[1,3,6,9], 9','[1,2]'],['[-3,0,4], 1','[0,2]'],['[2,2], 4','[0,1]']]),
q('maximum-average-subarray-i','Best energy window',9,'fixed-window','Easy','max_average(nums, k)','Return the largest mean among contiguous windows of length k (1 <= k <= len(nums)).','Slide by adding one and removing one.','O(n) time · O(1) space',`s = best = sum(nums[:k])
for i in range(k,len(nums)):
    s += nums[i]-nums[i-k]
    best = max(best,s)
return best/k`,[['[1,4,2,8], 2','5.0'],['[-7,-3], 1','-3.0'],['[2,6], 2','4.0']]),
q('minimum-size-subarray-sum','Shortest charge',9,'variable-window','Medium','min_len(target, nums)','For positive integers and a positive target, return the smallest contiguous length whose sum reaches target, or 0.','Shrink while the window is valid.','O(n) time · O(1) space',`l = s = 0
best = len(nums)+1
for r,x in enumerate(nums):
    s += x
    while s >= target:
        best = min(best,r-l+1)
        s -= nums[l]
        l += 1
return best if best <= len(nums) else 0`,[['7, [2,3,1,4,3]','2'],['9, [1,2]','0'],['4, [4]','1']]),
q('longest-repeating-character-replacement','Color streak',9,'variable-window','Medium','streak(s, k)','Find the longest substring that can be made all one character using at most k replacements.','Window length minus highest frequency is the cost.','O(n·a) time · O(a) space (a distinct symbols)',`from collections import Counter
freq = Counter()
l = best = 0
for r,c in enumerate(s):
    freq[c] += 1
    while r-l+1-max(freq.values()) > k:
        freq[s[l]] -= 1
        l += 1
    best = max(best,r-l+1)
return best`,[["'ABBA', 1",'3'],["'AAAA', 0",'4'],["'', 2",'0']]),
q('find-all-anagrams-in-a-string','Rune permutations',9,'fixed-window','Medium','anagrams(s, p)','Return indices where a substring is an anagram of nonempty p.','Maintain frequency counts for a window of len(p).','O(n·a) time · O(a) space',`from collections import Counter
need = Counter(p)
have = Counter()
out = []
for r,c in enumerate(s):
    have[c] += 1
    if r >= len(p):
        old = s[r-len(p)]
        have[old] -= 1
        if have[old] == 0:
            del have[old]
    if have == need:
        out.append(r-len(p)+1)
return out`,[["'abab', 'ab'",'[0,1,2]'],["'abc', 'z'",'[]'],["'aaa','aa'",'[0,1]']]),
q('find-pivot-index','Balance point',8,'prefix','Easy','pivot(nums)','Return the leftmost index with equal sums strictly to its left and right, or -1.','Total minus left minus current is right.','O(n) time · O(1) space',`total = sum(nums)
left = 0
for i,x in enumerate(nums):
    if left == total-left-x:
        return i
    left += x
return -1`,[['[1,2,3,3]','2'],['[0]','0'],['[1,2]','-1']]),
q('search-a-2d-matrix','Search the matrix',10,'binary-search','Medium','find(matrix, target)','Rows ascend, each begins above the previous row’s end. Return whether target exists.','Treat the matrix as a single sorted array.','O(log(mn)) time · O(1) space',`if not matrix or not matrix[0]:
    return False
n = len(matrix[0])
l,r = 0,len(matrix)*n-1
while l <= r:
    mid = (l+r)//2
    x = matrix[mid//n][mid%n]
    if x == target:
        return True
    if x < target:
        l = mid+1
    else:
        r = mid-1
return False`,[['[[1,3],[5,9]], 5','True'],['[[1,3]], 2','False'],['[], 0','False']]),
q('find-first-and-last-position-of-element-in-sorted-array','Find the boundaries',10,'binary-search','Medium','bounds(nums, target)','Return the first and last index of target in sorted nums, or [-1,-1].','Use lower and upper bounds.','O(log n) time · O(1) space',`from bisect import bisect_left,bisect_right
a = bisect_left(nums,target)
if a == len(nums) or nums[a] != target:
    return [-1,-1]
return [a,bisect_right(nums,target)-1]`,[['[1,2,2,4], 2','[1,2]'],['[], 9','[-1,-1]'],['[5], 5','[0,0]']]),
q('find-minimum-in-rotated-sorted-array','Rotated valley',10,'binary-search','Medium','minimum(nums)','Return minimum of a rotated ascending nonempty list with distinct values.','Compare mid with right to find the unsorted half.','O(log n) time · O(1) space',`l,r = 0,len(nums)-1
while l < r:
    m = (l+r)//2
    if nums[m] > nums[r]:
        l = m+1
    else:
        r = m
return nums[l]`,[['[4,5,1,2]','1'],['[1,2,3]','1'],['[7]','7']]),
q('capacity-to-ship-packages-within-d-days','Cargo capacity',10,'answer-search','Medium','capacity(weights, days)','Return smallest positive capacity that ships nonempty positive weights in order within days >= 1.','Binary search on feasible capacity.','O(n log(sum(weights))) time',`l,r = max(weights),sum(weights)
while l < r:
    m = (l+r)//2
    used = 1
    load = 0
    for w in weights:
        if load+w > m:
            used += 1
            load = 0
        load += w
    if used <= days:
        r = m
    else:
        l = m+1
return l`,[['[1,2,3,4], 2','6'],['[5], 1','5'],['[3,2,4], 3','4']]),
q('sort-colors','Three color sorting',10,'sorting','Medium','colors(nums)','Return a sorted list of 0s, 1s and 2s without comparison sorting.','Maintain three regions with a low, mid and high pointer.','O(n) time · O(n) output',`a = nums[:]
l,i,r = 0,0,len(a)-1
while i <= r:
    if a[i] == 0:
        a[l],a[i] = a[i],a[l]
        l += 1
        i += 1
    elif a[i] == 2:
        a[r],a[i] = a[i],a[r]
        r -= 1
    else:
        i += 1
return a`,[['[2,0,1,2,0]','[0,0,1,2,2]'],['[]','[]'],['[2,2]','[2,2]']]),
q('relative-sort-array','Custom sorting',10,'sorting','Easy','relative(nums, order)','Return nums sorted by the distinct values in order first, with remaining values ascending.','Use a rank dictionary and tuple keys.','O(n log n) time · O(m+n) space',`rank = {x:i for i,x in enumerate(order)}
return sorted(nums,key=lambda x:(rank.get(x,len(order)),x))`,[['[4,2,1,2,3], [2,4]','[2,2,4,1,3]'],['[5,1], []','[1,5]'],['[2], [2]','[2]']]),
q('evaluate-reverse-polish-notation','Postfix spells',11,'stack','Medium','evaluate(tokens)','Evaluate valid postfix integer expressions with +, -, * and / (truncate toward zero).','Pop right operand, then left operand.','O(n) time · O(n) space',`stack = []
for t in tokens:
    if t not in ('+','-','*','/'):
        stack.append(int(t))
        continue
    b,a = stack.pop(),stack.pop()
    if t == '+': stack.append(a+b)
    elif t == '-': stack.append(a-b)
    elif t == '*': stack.append(a*b)
    else: stack.append((abs(a)//abs(b)) * (-1 if (a<0)!=(b<0) else 1))
return stack[0]`,[["['2','3','+','4','*']",'20'],["['-7','2','/']",'-3'],["['8']", '8']]),
q('next-greater-element-i','Next greater beacon',11,'monotonic-stack','Easy','next_greater(nums)','For each distinct integer return the first greater value to its right or -1.','Scan right to left, discarding smaller stack tops.','O(n) time · O(n) space',`stack = []
out = [-1]*len(nums)
for i in range(len(nums)-1,-1,-1):
    while stack and stack[-1] <= nums[i]:
        stack.pop()
    if stack:
        out[i] = stack[-1]
    stack.append(nums[i])
return out`,[['[2,1,4,3]','[4,4,-1,-1]'],['[3,2,1]','[-1,-1,-1]'],['[]','[]']]),
q('largest-rectangle-in-histogram','Largest crystal rectangle',11,'monotonic-stack','Hard','rectangle(heights)','Return maximum rectangle area using consecutive histogram bars of width one and nonnegative height.','A smaller bar closes taller bars.','O(n) time · O(n) space',`a = heights+[0]
stack = []
best = 0
for i,h in enumerate(a):
    while stack and a[stack[-1]] > h:
        top = stack.pop()
        left = stack[-1] if stack else -1
        best = max(best,a[top]*(i-left-1))
    stack.append(i)
return best`,[['[2,1,5,6,2,3]','10'],['[2,2]','4'],['[]','0']]),
q('number-of-recent-calls','Recent signals',11,'queue','Easy','recent(times)','For strictly increasing timestamps return the number of signals in [t-3000,t] at each t.','Remove old timestamps from the left of a deque.','O(n) time · O(n) space',`from collections import deque
q = deque()
out = []
for t in times:
    q.append(t)
    while q[0] < t-3000:
        q.popleft()
    out.append(len(q))
return out`,[['[1,100,3001,3002]','[1,2,3,3]'],['[]','[]'],['[0,4000]','[1,1]']]),
q('middle-of-the-linked-list','Find the middle node',12,'linked-list','Easy','middle(values)','Build a linked chain from values and return its middle value (second middle if even), or None if empty.','Move a fast pointer twice as quickly as slow.','O(n) time · O(n) chain, O(1) pointer space',`class Node:
    def __init__(self,v,n=None):
        self.v,self.next = v,n
head = None
for v in reversed(values):
    head = Node(v,head)
slow = fast = head
while fast and fast.next:
    slow = slow.next
    fast = fast.next.next
return slow.v if slow else None`,[['[1,2,3,4]','3'],['[7]','7'],['[]','None']]),
q('remove-nth-node-from-end-of-list','Remove from the tail',12,'linked-list','Medium','remove_end(values, n)','Build a linked list, remove its nth node from the end (valid n), return the resulting values.','Keep two pointers n nodes apart using a dummy head.','O(n) time · O(n) chain',`class Node:
    def __init__(self,v,n=None):
        self.v,self.next = v,n
head = None
for v in reversed(values):
    head = Node(v,head)
dummy = Node(None,head)
fast = slow = dummy
for _ in range(n):
    fast = fast.next
while fast.next:
    fast,slow = fast.next,slow.next
slow.next = slow.next.next
out = []
node = dummy.next
while node:
    out.append(node.v)
    node = node.next
return out`,[['[1,2,3], 2','[1,3]'],['[5], 1','[]'],['[1,2], 2','[2]']]),
q('invert-binary-tree','Mirror a tree',13,'tree-dfs','Easy','mirror(tree)','A tree is None or [value,left,right]. Return its mirror using the same representation.','Recursively swap the result of left and right.','O(n) time · O(h) recursion plus output',`if tree is None:
    return None
v,l,r = tree
return [v,mirror(r),mirror(l)]`,[['[1,[2,None,None],None]','[1,None,[2,None,None]]'],['None','None'],['[5,None,None]','[5,None,None]']]),
q('same-tree','Identical trees',13,'tree-dfs','Easy','same(a,b)','Trees are None or [value,left,right]. Return whether they have identical structure and values.','Check both roots and both pairs of children.','O(n) time · O(h) stack',`if a is None or b is None:
    return a is b
return a[0]==b[0] and same(a[1],b[1]) and same(a[2],b[2])`,[['None,None','True'],['[1,None,None],[2,None,None]','False'],['[1,[2,None,None],None],[1,None,[2,None,None]]','False']]),
q('binary-tree-right-side-view','Tree skyline',13,'tree-bfs','Medium','skyline(tree)','Trees are None or [value,left,right]. Return the rightmost value at each depth, top to bottom.','Use level-by-level BFS.','O(n) time · O(w) queue',`from collections import deque
q = deque([tree]) if tree else deque()
out = []
while q:
    for _ in range(len(q)):
        v,l,r = q.popleft()
        if l: q.append(l)
        if r: q.append(r)
    out.append(v)
return out`,[['[1,[2,None,[4,None,None]],[3,None,None]]','[1,3,4]'],['None','[]'],['[7,None,None]','[7]']]),
q('kth-smallest-element-in-a-bst','Kth smallest key',13,'tree-dfs','Medium','kth(tree,k)','A BST is None or [value,left,right]. Return the kth smallest key for valid 1-based k.','Inorder traversal visits keys in sorted order.','O(h+k) time · O(h) space',`stack = []
node = tree
while node or stack:
    while node:
        stack.append(node)
        node = node[1]
    node = stack.pop()
    k -= 1
    if k == 0: return node[0]
    node = node[2]`,[['[2,[1,None,None],[3,None,None]], 2','2'],['[5,None,None],1','5'],['[3,[2,[1,None,None],None],None],1','1']]),
q('last-stone-weight','Crystal collision',14,'heap','Easy','last_stone(stones)','Repeatedly remove the two largest positive weights and add their positive difference if any. Return remaining weight or 0.','Use a max heap simulated with negatives.','O(n log n) time · O(n) space',`import heapq
h = [-x for x in stones]
heapq.heapify(h)
while len(h)>1:
    a,b = -heapq.heappop(h),-heapq.heappop(h)
    if a>b: heapq.heappush(h,b-a)
return -h[0] if h else 0`,[['[2,7,4,1,8,1]','1'],['[4,4]','0'],['[]','0']]),
q('k-closest-points-to-origin','Nearest beacons',14,'heap','Medium','closest(points,k)','Return k points with smallest squared distance from zero, sorted by (distance,x,y).','Use a size-k selection or nsmallest.','O(n log k) time · O(k) space for k>=2',`import heapq
return heapq.nsmallest(k,points,key=lambda p:(p[0]**2+p[1]**2,p[0],p[1]))`,[['[[2,0],[1,1],[0,1]], 2','[[0,1],[1,1]]'],['[[1,0],[-1,0]],1','[[-1,0]]'],['[],0','[]']]),
q('insert-interval','Insert a time slot',15,'intervals','Medium','insert(intervals, new)','Given sorted nonoverlapping closed intervals, insert new and merge any overlaps, including touching endpoints.','Append preceding intervals, merge intersections, append remainder.','O(n) time · O(n) output',`out = []
i = 0
a,b = new
while i<len(intervals) and intervals[i][1]<a:
    out.append(intervals[i]); i+=1
while i<len(intervals) and intervals[i][0]<=b:
    a=min(a,intervals[i][0]); b=max(b,intervals[i][1]); i+=1
return out+[[a,b]]+intervals[i:]`,[['[[1,2],[5,7]], [2,6]','[[1,7]]'],['[],[3,4]','[[3,4]]'],['[[1,2]],[4,5]','[[1,2],[4,5]]']]),
q('minimum-number-of-arrows-to-burst-balloons','Minimum pulse shots',15,'intervals','Medium','shots(intervals)','Each closed interval is hit by a pulse at any point in it. Return the fewest pulses covering all intervals.','Sort by right endpoint and choose the earliest possible end.','O(n log n) time · O(n) sorted copy',`count = 0
end = None
for a,b in sorted(intervals,key=lambda x:x[1]):
    if end is None or a>end:
        end=b
        count+=1
return count`,[['[[1,3],[2,4],[5,6]]','2'],['[[1,2],[2,3]]','1'],['[]','0']]),
q('jump-game-ii','Fewest jumps',15,'greedy','Medium','jumps(nums)','Given nonnegative jump lengths and a guaranteed reachable last index, return minimum jumps.','Expand the reachable frontier when the current layer ends.','O(n) time · O(1) space',`end=far=steps=0
for i in range(len(nums)-1):
    far=max(far,i+nums[i])
    if i==end:
        steps+=1
        end=far
return steps`,[['[2,3,1,1,4]','2'],['[0]','0'],['[1,1,1]','2']]),
q('partition-labels','Split distinct rune regions',15,'greedy','Medium','partition(s)','Partition s into as many contiguous segments as possible so no character crosses a segment boundary. Return lengths.','Track the farthest last occurrence.','O(n) time · O(a) space',`last={c:i for i,c in enumerate(s)}
out=[]
start=end=0
for i,c in enumerate(s):
    end=max(end,last[c])
    if i==end:
        out.append(i-start+1)
        start=i+1
return out`,[["'abacdeed'",'[3,1,4]'],["'aaa'",'[3]'],["''",'[]']]),
q('generate-parentheses','Balanced bracket spells',16,'backtracking','Medium','generate(n)','Return all balanced strings of n pairs of parentheses in lexicographic order.','Never close more than you open.','O(Cn·n) time · O(n) stack plus output',`out=[]
def dfs(s,l,r):
    if r==n:
        out.append(s); return
    if l<n: dfs(s+'(',l+1,r)
    if r<l: dfs(s+')',l,r+1)
dfs('',0,0)
return out`,[['2',"['(())','()()']"],['1',"['()']"],['0',"['']"]]),
q('combinations','Choose a team',16,'backtracking','Medium','choose(n,k)','Return lexicographically ordered k-element combinations from 1..n (0 <= k <= n).','Recurse only to increasing indices.','O(C(n,k)·k) output time · O(k) stack with pruning',`out=[]
def dfs(start,path):
    if len(path)==k:
        out.append(path[:]); return
    for x in range(start,n-(k-len(path))+2):
        dfs(x+1,path+[x])
dfs(1,[])
return out`,[['3,2','[[1,2],[1,3],[2,3]]'],['1,0','[[]]'],['2,2','[[1,2]]']]),
q('subsets-ii','Unique subsets',16,'backtracking','Medium','unique_subsets(nums)','Return all unique subsets, each sorted; sort the outer list lexicographically.','Sort and skip repeated choices at the same recursion depth.','O(n·2^n) generation plus output sorting',`a=sorted(nums)
out=[]
def dfs(i,path):
    out.append(path[:])
    for j in range(i,len(a)):
        if j>i and a[j]==a[j-1]: continue
        dfs(j+1,path+[a[j]])
dfs(0,[])
return sorted(out)`,[['[1,2,2]','[[],[1],[1,2],[1,2,2],[2],[2,2]]'],['[]','[[]]'],['[3,3]','[[],[3],[3,3]]']]),
q('max-area-of-island','Largest jelly island',17,'graph-dfs','Medium','area(grid)','Given a rectangular 0/1 grid, return largest four-neighbor connected component of 1s.','Explore each unvisited land cell with an explicit stack.','O(mn) time · O(mn) space',`seen=set()
best=0
for i,row in enumerate(grid):
    for j,x in enumerate(row):
        if not x or (i,j) in seen: continue
        stack=[(i,j)]; seen.add((i,j)); size=0
        while stack:
            r,c=stack.pop(); size+=1
            for a,b in ((r+1,c),(r-1,c),(r,c+1),(r,c-1)):
                if 0<=a<len(grid) and 0<=b<len(row) and grid[a][b] and (a,b) not in seen:
                    seen.add((a,b)); stack.append((a,b))
        best=max(best,size)
return best`,[['[[1,1,0],[0,1,1]]','4'],['[[0]]','0'],['[]','0']]),
q('rotting-oranges','Spreading glow',17,'graph-bfs','Medium','spread(grid)','0=empty, 1=unlit, 2=lit. Each minute light reaches four-neighbor unlit cells. Return minutes to light all, or -1.','Start BFS from all lit cells together.','O(mn) time · O(mn) space',`from collections import deque
a=[r[:] for r in grid]
q=deque((i,j,0) for i,row in enumerate(a) for j,x in enumerate(row) if x==2)
fresh=sum(row.count(1) for row in a)
t=0
while q:
    i,j,t=q.popleft()
    for r,c in ((i+1,j),(i-1,j),(i,j+1),(i,j-1)):
        if 0<=r<len(a) and 0<=c<len(a[r]) and a[r][c]==1:
            a[r][c]=2; fresh-=1; q.append((r,c,t+1))
return t if fresh==0 else -1`,[['[[2,1,1],[0,1,0]]','2'],['[[2,0,1]]','-1'],['[[0]]','0']]),
q('shortest-path-in-binary-matrix','Shortest safe path',17,'graph-bfs','Medium','shortest(grid)','In a square 0/1 matrix, move in eight directions through zeros. Return shortest path length in cells from top-left to bottom-right, or -1.','BFS with visited marking at enqueue.','O(n²) time · O(n²) space',`from collections import deque
n=len(grid)
if not n or grid[0][0] or grid[-1][-1]: return -1
q=deque([(0,0,1)]); seen={(0,0)}
while q:
    r,c,d=q.popleft()
    if r==c==n-1: return d
    for dr in (-1,0,1):
        for dc in (-1,0,1):
            a,b=r+dr,c+dc
            if 0<=a<n and 0<=b<n and not grid[a][b] and (a,b) not in seen:
                seen.add((a,b)); q.append((a,b,d+1))
return -1`,[['[[0,1],[1,0]]','2'],['[[0]]','1'],['[[1]]','-1']]),
q('course-schedule-ii','Learning order',18,'topological','Medium','order(n, prerequisites)','Each [a,b] means b must precede a. Return the lexicographically smallest valid ordering of 0..n-1, or [].','Kahn algorithm with a min heap for zero-indegree vertices.','O((V+E) log V) upper bound · O(V+E) space',`import heapq
adj=[[] for _ in range(n)]; deg=[0]*n
for a,b in prerequisites:
    adj[b].append(a); deg[a]+=1
q=[i for i in range(n) if not deg[i]]; heapq.heapify(q)
out=[]
while q:
    u=heapq.heappop(q); out.append(u)
    for v in adj[u]:
        deg[v]-=1
        if not deg[v]: heapq.heappush(q,v)
return out if len(out)==n else []`,[['4, [[2,0],[2,1],[3,2]]','[0,1,2,3]'],['2,[[0,1],[1,0]]','[]'],['3,[]','[0,1,2]']]),
q('redundant-connection','Find the extra bridge',18,'union-find','Medium','redundant(edges)','Edges connect labels 1..len(edges) in an undirected tree plus one extra edge. Return the edge that first closes a cycle.','Union roots only when different.','O(n α(n)) amortized · O(n) space',`p=list(range(len(edges)+1)); size=[1]*len(p)
def root(x):
    while p[x]!=x:
        p[x]=p[p[x]]; x=p[x]
    return x
for a,b in edges:
    x,y=root(a),root(b)
    if x==y: return [a,b]
    if size[x]<size[y]: x,y=y,x
    p[y]=x; size[x]+=size[y]
return []`,[['[[1,2],[2,3],[1,3]]','[1,3]'],['[[1,2],[2,3],[3,4],[2,4]]','[2,4]'],['[[1,2],[1,3],[2,3]]','[2,3]']]),
q('path-with-minimum-effort','Least steep trail',18,'shortest-path','Medium','effort(heights)','Find a four-neighbor route from top-left to bottom-right minimizing the maximum absolute height difference on any step. Grid is nonempty.','Dijkstra with max instead of sum in relaxation.','O(mn log(mn)) time · O(mn) space',`import heapq
m,n=len(heights),len(heights[0])
dist=[[float('inf')]*n for _ in range(m)]; dist[0][0]=0
q=[(0,0,0)]
while q:
    d,r,c=heapq.heappop(q)
    if d!=dist[r][c]: continue
    if (r,c)==(m-1,n-1): return d
    for a,b in ((r+1,c),(r-1,c),(r,c+1),(r,c-1)):
        if 0<=a<m and 0<=b<n:
            e=max(d,abs(heights[a][b]-heights[r][c]))
            if e<dist[a][b]: dist[a][b]=e; heapq.heappush(q,(e,a,b))`,[['[[1,5],[2,3]]','1'],['[[8]]','0'],['[[1,10]]','9']]),
q('min-cost-climbing-stairs','Minimum stair cost',19,'dp1','Easy','min_cost(cost)','Pay cost of each step visited, start at step 0 or 1 and move by 1 or 2. Return minimum cost to reach just beyond the list (len >= 2).','The cost to reach i depends on the last two positions.','O(n) time · O(1) space',`a=b=0
for i in range(2,len(cost)+1):
    a,b=b,min(b+cost[i-1],a+cost[i-2])
return b`,[['[10,15,20]','15'],['[1,1]','1'],['[0,0,9]','0']]),
q('maximum-product-subarray','Maximum product streak',19,'dp1','Medium','max_product(nums)','For nonempty integers return largest product of any nonempty contiguous subarray.','Track both largest and smallest products ending here.','O(n) time · O(1) space',`hi=lo=ans=nums[0]
for x in nums[1:]:
    a,b=hi*x,lo*x
    hi=max(x,a,b); lo=min(x,a,b)
    ans=max(ans,hi)
return ans`,[['[2,3,-2,4]','6'],['[-2,3,-4]','24'],['[0,-1]','0']]),
q('decode-ways','Decode the message',19,'dp1','Medium','decode(s)','For a nonempty digit string, count decodings with 1..26 mapping to letters. No leading zero in any code.','A valid one-digit or two-digit suffix extends earlier ways.','O(n) time · O(1) space',`a,b=1,int(s[0]!='0')
for i in range(1,len(s)):
    c=(b if s[i]!='0' else 0)+(a if 10<=int(s[i-1:i+1])<=26 else 0)
    a,b=b,c
return b`,[["'226'",'3'],["'06'",'0'],["'10'",'1']]),
q('partition-equal-subset-sum','Equal energy packs',19,'knapsack','Medium','equal_pack(nums)','For positive integers, return whether the values can be split into two equal-sum groups.','Use reachable subset sums up to half the total.','O(nS) time · O(S) space',`s=sum(nums)
if s%2: return False
target=s//2
reachable={0}
for x in nums:
    reachable |= {v+x for v in reachable if v+x<=target}
return target in reachable`,[['[1,5,11,5]','True'],['[1,2,5]','False'],['[2,2]','True']]),
q('coin-change-ii','Count coin combinations',19,'knapsack','Medium','ways(amount, coins)','Return ways to total amount using unlimited distinct positive coin denominations, ignoring order.','Process coin types outside, amounts ascending inside.','O(amount·n) time · O(amount) space',`dp=[0]*(amount+1); dp[0]=1
for c in coins:
    for x in range(c,amount+1):
        dp[x]+=dp[x-c]
return dp[amount]`,[['5, [1,2,5]','4'],['3,[2]','0'],['0,[1]','1']]),
q('minimum-path-sum','Cheapest grid route',19,'dp2','Medium','path_cost(grid)','For a nonempty nonnegative rectangular grid, find minimum total cell cost from top-left to bottom-right using right/down moves.','Each cell depends on top and left.','O(mn) time · O(n) space',`n=len(grid[0])
dp=[float('inf')]*n; dp[0]=0
for row in grid:
    for j,x in enumerate(row):
        dp[j]=x+min(dp[j],dp[j-1] if j else float('inf'))
return dp[-1]`,[['[[1,3,1],[1,5,1],[4,2,1]]','7'],['[[8]]','8'],['[[1,2,3]]','6']]),
q('unique-paths-ii','Routes around blockers',19,'dp2','Medium','paths(grid)','Count right/down routes from top-left to bottom-right; 1 blocks a cell and 0 is open. Grid is nonempty.','Zero a DP cell at any obstacle.','O(mn) time · O(n) space',`dp=[0]*len(grid[0]); dp[0]=1
for row in grid:
    for j,x in enumerate(row):
        if x: dp[j]=0
        elif j: dp[j]+=dp[j-1]
return dp[-1]`,[['[[0,0],[0,0]]','2'],['[[1]]','0'],['[[0,1],[0,0]]','1']]),
q('implement-trie-prefix-tree','Prefix lookup',20,'trie','Medium','prefix_lookup(words, queries)','Build a trie and return booleans for whether each query is a prefix of any inserted word (empty query matches if words is nonempty).','Use a nested dictionary for each prefix.','O(total characters) time · O(total inserted characters) space',`root={}
for w in words:
    node=root
    for c in w:
        node=node.setdefault(c,{})
out=[]
for w in queries:
    node=root
    for c in w:
        if c not in node: break
        node=node[c]
    else:
        out.append(bool(words)); continue
    out.append(False)
return out`,[["['jelly','jet'],['je','jel','jam']", '[True,True,False]'],["[],['','a']", '[False,False]'],["['a'],['','a','aa']", '[True,True,False]']]),
q('repeated-substring-pattern','Repeating rune string',20,'string-match','Easy','repeated(s)','Return whether nonempty s consists of at least two copies of a shorter string.','Use the final longest proper prefix/suffix length.','O(n) time · O(n) space',`n=len(s); lps=[0]*n; j=0
for i in range(1,n):
    while j and s[i]!=s[j]: j=lps[j-1]
    if s[i]==s[j]: j+=1
    lps[i]=j
p=n-lps[-1]
return p<n and n%p==0`,[["'ababab'",'True'],["'aba'",'False'],["'a'",'False']]),
q('counting-bits','Bit population table',20,'bits','Easy','bits(n)','Return number of set bits in every integer from 0 through n (n >= 0).','Shifting right removes the least significant bit.','O(n) time · O(n) output',`out=[0]*(n+1)
for i in range(1,n+1):
    out[i]=out[i>>1]+(i&1)
return out`,[['5','[0,1,1,2,1,2]'],['0','[0]'],['2','[0,1,1]']]),
q('power-of-two','Power of two',20,'bits','Easy','power(n)','Return whether integer n is a positive power of 2.','A positive power of two has exactly one set bit.','O(1) bit operations',`return n>0 and (n & (n-1))==0`,[['16','True'],['0','False'],['6','False']]),
q('greatest-common-divisor-of-strings','Common rune divisor',20,'math','Easy','divisor(a,b)','For nonempty strings, return the longest string whose repetitions make both a and b, or an empty string.','If concatenations commute, gcd of lengths gives the candidate.','O(n+m) time · O(n+m) space',`from math import gcd
return a[:gcd(len(a),len(b))] if a+b==b+a else ''`,[["'ABAB','AB'", "'AB'"],["'ABC','AB'","''"],["'AAA','AAAA'","'A'"]]),
q('rotate-image','Rotate a crystal grid',21,'matrix','Medium','rotate(matrix)','Return a square matrix rotated 90 degrees clockwise.','Transpose, then reverse each row.','O(n²) time · O(n²) output',`return [list(row) for row in zip(*matrix[::-1])]`,[['[[1,2],[3,4]]','[[3,1],[4,2]]'],['[[5]]','[[5]]'],['[]','[]']]),
q('set-matrix-zeroes','Zero infected rows and columns',21,'matrix','Medium','zero(matrix)','Return a copy with every row and column containing an original zero entirely zeroed.','Record original zero positions before modifying.','O(mn) time · O(m+n) auxiliary plus output',`rows=set(); cols=set()
for i,row in enumerate(matrix):
    for j,x in enumerate(row):
        if x==0: rows.add(i); cols.add(j)
return [[0 if i in rows or j in cols else x for j,x in enumerate(row)] for i,row in enumerate(matrix)]`,[['[[1,0],[3,4]]','[[0,0],[3,0]]'],['[[1]]','[[1]]'],['[[0,1,2]]','[[0,0,0]]']]),
q('count-of-smaller-numbers-after-self','Smaller to the right',21,'fenwick','Hard','smaller(nums)','For each integer return the number of strictly smaller values to its right.','Coordinate compress values and scan backwards using a Fenwick tree.','O(n log n) time · O(n) space',`rank={v:i+1 for i,v in enumerate(sorted(set(nums)))}
bit=[0]*(len(rank)+1); out=[]
for x in reversed(nums):
    j=rank[x]-1; s=0
    while j:
        s+=bit[j]; j-=j&-j
    out.append(s); j=rank[x]
    while j<len(bit):
        bit[j]+=1; j+=j&-j
return out[::-1]`,[['[5,2,6,1]','[2,1,1,0]'],['[2,2]','[0,0]'],['[]','[]']]),
q('range-sum-query-2d-immutable','Rectangle totals',21,'prefix','Medium','rectangle_sums(matrix, queries)','For a nonempty rectangular integer matrix, each query [r1,c1,r2,c2] asks for inclusive rectangle sum. Return all sums.','Build a padded 2D prefix table, use inclusion-exclusion.','O(mn+q) time · O(mn) space',`m,n=len(matrix),len(matrix[0])
p=[[0]*(n+1) for _ in range(m+1)]
for i in range(m):
    for j in range(n):
        p[i+1][j+1]=matrix[i][j]+p[i][j+1]+p[i+1][j]-p[i][j]
return [p[d+1][e+1]-p[a][e+1]-p[d+1][b]+p[a][b] for a,b,d,e in queries]`,[['[[1,2],[3,4]],[[0,0,1,1],[1,0,1,1]]','[10,7]'],['[[5]],[[0,0,0,0]]','[5]'],['[[0]],[]','[]']]),
]
