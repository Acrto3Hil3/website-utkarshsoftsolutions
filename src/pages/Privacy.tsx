import LegalPage from './LegalPage'
import { siteConfig } from '../lib/site-config'

const { company } = siteConfig

export default function Privacy() {
  return (
    <LegalPage title="Privacy policy" updated="2 October 2026">
      <p>
        This policy explains what personal information {company.name} collects
        through this website, why we collect it, and what we do with it. It
        covers this website only, not any software we build for clients, which
        is governed by the agreement for that project.
      </p>

      <h2 className="text-lead pt-6">What we collect</h2>
      <p>
        The only information this site asks for is what you type into the
        contact form: your name, email address, and optionally your company
        name, phone number, the kind of work you need, a budget range, and your
        description of the project.
      </p>
      <p>
        We do not use advertising trackers, we do not sell data, and we do not
        set cookies for marketing. If analytics are enabled on this site they
        are limited to aggregate page views and contain no personal identifiers.
      </p>

      <h2 className="text-lead pt-6">Why we collect it</h2>
      <p>
        To reply to your enquiry and, if the work goes ahead, to carry out the
        project. That is the only purpose. We will not add you to a mailing list
        without asking.
      </p>

      <h2 className="text-lead pt-6">
        Who else sees it
      </h2>
      <p>
        Form submissions are delivered to us by email through a third-party
        email provider, which processes the message in order to deliver it. The
        site and the form are hosted on standard cloud infrastructure. We do not
        share your enquiry with anyone else.
      </p>

      <h2 className="text-lead pt-6">How long we keep it</h2>
      <p>
        Enquiries that do not become projects are kept for up to twelve months
        and then deleted. Project correspondence is kept for the duration of the
        engagement and for as long as afterwards as our tax and contractual
        obligations require.
      </p>

      <h2 className="text-lead pt-6">Your rights</h2>
      <p>
        You can ask us what information we hold about you, ask for it to be
        corrected, or ask for it to be deleted. Write to{' '}
        <a className="link" href={`mailto:${company.email}`}>
          {company.email}
        </a>{' '}
        and we will respond within thirty days.
      </p>

      <h2 className="text-lead pt-6">Security</h2>
      <p>
        The site is served over HTTPS and form submissions are transmitted
        encrypted. No method of transmission is completely secure, so please do
        not send passwords, tile details, or other credentials through the
        contact form.
      </p>

      <h2 className="text-lead pt-6">Changes</h2>
      <p>
        If this policy changes we will update the date at the top of this page.
      </p>

      <h2 className="text-lead pt-6">Contact</h2>
      <p>
        {company.name}
        <br />
        {company.location}
        <br />
        <a className="link" href={`mailto:${company.email}`}>
          {company.email}
        </a>
        <br />
        {company.phone}
      </p>
    </LegalPage>
  )
}
