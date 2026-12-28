import { enquiry } from '../content/stay'
import { EnquiryForm } from '../enquiry/EnquiryForm'

export function Enquire() {
  return (
    <section id="enquiry" tabIndex={-1} data-page-tone="page-dark" data-still-tone="page-dark" className="enquire" aria-labelledby="enquiry-title">
      <div className="enquire-words">
        <h2 id="enquiry-title" className="display display-page">
          <span className="line">{enquiry.title[0]}</span>{' '}<span className="line">{enquiry.title[1]} <em>{enquiry.title[2]}</em></span>
        </h2>
        <p className="lead">{enquiry.lead}</p>
      </div>
      <EnquiryForm />
    </section>
  )
}
