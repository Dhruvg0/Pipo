import { worlds } from './lessons/index.js'
import { extraQuestions } from './arenaExtra.js'
import { patternFor } from './patterns.js'
// Community-reported associations only. These are not verified employer records.
const sources = {
  Amazon: 'https://github.com/devshreebharatia/LeetCode-Problems/blob/master/AMAZON_INTERVIEW_QUESTIONS',
  Google: 'https://github.com/sumikchakraborty/faang-coding-interview-questions#google',
  Microsoft: 'https://github.com/akashthota/faang-coding-interview-questions#microsoft',
  Meta: 'https://github.com/TeamShiksha/Senior-Leadership-Big-Tech-Interview-Prep/blob/prod/meta_interview_prep.md',
  Infosys: 'https://github.com/snehasishroy/leetcode-companywise-interview-questions/blob/master/infosys/all.csv',
}
const reported = {
 Amazon: ['two-sum','valid-parentheses','combination-sum','permutations','merge-intervals','word-search','validate-binary-search-tree','binary-tree-level-order-traversal','best-time-to-buy-and-sell-stock','lru-cache','number-of-islands','course-schedule','find-median-from-data-stream','longest-increasing-subsequence','diameter-of-binary-tree','min-stack'],
 Google: ['two-sum','number-of-islands','merge-intervals','lru-cache','validate-binary-search-tree','longest-substring-without-repeating-characters','trapping-rain-water','kth-largest-element-in-an-array'],
 Microsoft: ['two-sum','valid-parentheses','3sum','merge-two-sorted-lists'],
 Meta: ['two-sum','valid-palindrome','merge-intervals','diameter-of-binary-tree','top-k-frequent-elements','lru-cache','product-of-array-except-self','number-of-islands','longest-substring-without-repeating-characters','group-anagrams','subarray-sum-equals-k','lowest-common-ancestor-of-a-binary-tree','word-break','3sum'],
 Infosys: ['two-sum','longest-substring-without-repeating-characters','container-with-most-water','valid-parentheses','merge-two-sorted-lists','3sum'],
}
export const companyNames = Object.keys(sources)
export function companyTags(slug) {
  return companyNames.filter(c => reported[c].includes(slug)).map(name=>({name,url:sources[name]}))
}
const campaignBank = Object.entries(worlds).flatMap(([worldId,lessons])=>lessons.flatMap(lesson=>
  lesson.exercises.filter(ex=>ex.lc).map(ex=>({...ex,worldId:Number(worldId),lessonId:lesson.id,topic:lesson.title,companies:companyTags(ex.lc)}))
))

export const interviewBank = [...campaignBank, ...extraQuestions.map(e=>({...e,companies:companyTags(e.lc)}))].map(e=>({...e,pattern:patternFor(e)}))
