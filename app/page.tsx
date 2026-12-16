import Script from 'next/script'
import { siteBodyHtml } from './site-body'

export default function Page() {
  return (
    <>
      <div dangerouslySetInnerHTML={{ __html: siteBodyHtml }} />
      <Script src="/site.js" strategy="afterInteractive" />
    </>
  )
}
