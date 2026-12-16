import LegalPage from './LegalPage'
import { siteConfig } from '../lib/site-config'

const { company } = siteConfig

export default function Terms() {
  return (
    <LegalPage title="Terms and conditions" updated="2 October 2026">
      <p>
        These terms apply to the use of this website and to enquiries made
        through it. Work we carry out for a client is governed by the separate
        written proposal and agreement for that project, which takes precedence
        over anything on this page.
      </p>

      <h2 className="text-lead pt-6">Using this site</h2>
      <p>
        You may read this site and contact us through it. You may not attempt to
        disrupt it, probe it for vulnerabilities without our written permission,
        scrape it at a rate that affects its availability, or use it to send
        unsolicited commercial messages.
      </p>

      <h2 className="text-lead pt-6">
        Nothing here is an offer
      </h2>
      <p>
        Descriptions of services, timelines, and past work on this site are for
        information. They are not a quotation and not a contract. A binding
        commitment exists only once both parties have signed a written proposal
        setting out scope, price, and timeline.
      </p>

      <h2 className="text-lead pt-6">Project work</h2>
      <p>
        Scope is fixed in writing before work starts. Changes requested after
        that are quoted separately. Unless the project agreement says otherwise,
        ownership of the source code we write for you transfers to you on final
        payment, and we hand over the code and deployment details at that point.
      </p>
      <p>
        Third-party components used in a project remain under their own
        licences. We will tell you which ones a project depends on.
      </p>

      <h2 className="text-lead pt-6">Confidentiality</h2>
      <p>
        We treat client information as confidential. Several projects listed on
        this site are shown without a link or client detail for that reason. We
        will not name you as a client publicly without your permission.
      </p>

      <h2 className="text-lead pt-6">
        Our content
      </h2>
      <p>
        The text, layout, and graphics on this site belong to {company.name}.
        Please do not republish them as your own. Client names and product names
        mentioned here belong to their respective owners.
      </p>

      <h2 className="text-lead pt-6">Liability</h2>
      <p>
        This site is provided as is. We take care to keep it accurate but do not
        warrant that it is free of errors or always available. To the extent
        permitted by law, we are not liable for loss arising from use of this
        website. Liability in respect of project work is dealt with in the
        project agreement.
      </p>

      <h2 className="text-lead pt-6">
        Governing law
      </h2>
      <p>
        These terms are governed by the laws of India, and the courts of India
        have jurisdiction over any dispute arising from them.
      </p>

      <h2 className="text-lead pt-6">Contact</h2>
      <p>
        Questions about these terms:{' '}
        <a className="link" href={`mailto:${company.email}`}>
          {company.email}
        </a>
      </p>
    </LegalPage>
  )
}
