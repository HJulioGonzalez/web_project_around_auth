import twitterIcon from '../../../images/x-twitter.png';
import linkedInIcon from '../../../images/linkedin.png';
import instagramIcon from '../../../images/instagram.png';
import whatsappIcon from '../../../images/whatsapp.png';
import facebookIcon from '../../../images/facebook.png';
export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__icons">
        <a
          className="footer__icon footer__icon-linkedin"
          href="http://linkedin.com/"
          target="_blank" rel="noopener noreferrer"
        >
          <img src={linkedInIcon} alt="linkedin" />
        </a>
        <a
          className="footer__icon footer__icon-instagram"
          href="http://instagram.com/"
          target="_blank" rel="noopener noreferrer"
        >
          <img src={instagramIcon} alt="instagram" />
        </a>
        <a
          className="footer__icon footer__icon-whatsapp"
          href="https://web.whatsapp.com/"
          target="_blank" rel="noopener noreferrer"
        >
          <img src={whatsappIcon} alt="whatsapp" />
        </a>
        <a
          className="footer__icon footer__icon-twitter"
          href="https://twitter.com/"
          target="_blank" rel="noopener noreferrer"
        >
          <img src={twitterIcon} alt="twitter" />
        </a>
        <a
          className="footer__icon footer__icon-facebook"
          href="https://facebook.com/"
          target="_blank" rel="noopener noreferrer"
        >
          <img src={facebookIcon} alt="facebook" />
        </a>
      </div>
      <p className="footer__links">
        <a href="#" className="footer__link">
          Info
        </a>
        <span>·</span>
        <a href="#" className="footer__link">
          Support
        </a>
        <span>·</span>
        <a href="#" className="footer__link">
          Marketing
        </a>
      </p>
      <p className="footer__copyright">&#169; 2024 Habib Julio</p>
    </footer>
  );
}
