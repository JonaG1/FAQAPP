import FaqItem from "../FaqItem"
import "./index.css"

const Faqs = (props) => {
  const { faqsList } = props;
  return (
    <div className="faq_Container">
      <div className="faq_content">
        <h1>FAQs</h1>
      <ul>
        {faqsList.map(each => (
          <FaqItem faqDeatils={each} key={each.id} />
        ))}
      </ul>
      </div>
    </div>
  )
}

export default Faqs;
