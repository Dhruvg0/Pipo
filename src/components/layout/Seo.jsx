import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { publicPages, SITE_URL } from '../../../seo/pages.mjs'

export default function Seo() {
  const { pathname } = useLocation()
  useEffect(() => {
    const path = pathname.replace(/\/+$/, '') || '/'
    const publicPage = publicPages[path]
    const page = publicPage || {title:'Pipo | Jelly DSA Adventure',description:publicPages['/'].description}
    document.title=page.title
    function content(selector, value) { document.querySelector(selector)?.setAttribute('content',value) }
    content('meta[name="description"]',page.description)
    content('meta[name="robots"]',publicPage?'index, follow, max-image-preview:large':'noindex, follow')
    content('meta[property="og:title"]',page.title)
    content('meta[property="og:description"]',page.description)
    content('meta[property="og:url"]',SITE_URL+(publicPage?path:'/'))
    content('meta[name="twitter:title"]',page.title)
    content('meta[name="twitter:description"]',page.description)
    const canonical = document.querySelector('link[rel="canonical"]')
    if(publicPage) {
      if(canonical) canonical.href=SITE_URL+path
      else {const link=document.createElement('link');link.rel='canonical';link.href=SITE_URL+path;document.head.append(link)}
    } else canonical?.remove()
  },[pathname])
  return null
}
