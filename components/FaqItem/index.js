import { Component } from "react";
import "./index.css";

class FaqItem extends Component {
  state = { isExpand: false };

  toggleButton = () => {
    this.setState((per) => ({
      isExpand: !per.isExpand,
    }));
  };

  render() {
    const { faqDeatils } = this.props;
    const { isExpand } = this.state;
    const icon = isExpand
      ? "https://assets.ccbp.in/frontend/react-js/faqs-minus-icon-img.png"
      : "https://assets.ccbp.in/frontend/react-js/faqs-plus-icon-img.png";
    return (
      <li>
          <div className="question_container">
            <h3>{faqDeatils.questionText}</h3>
            <button onClick={this.toggleButton}>
              <img src={icon} alt={isExpand? "minus": "plus"} />
            </button>
          </div>
          {isExpand && <p className="answer-text">{faqDeatils.answerText}</p>}
      </li>
    );
  }
}

export default FaqItem;
