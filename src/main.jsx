import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import "./style.css";

const PHONE = "918668832419";
const UPI_DONATE = "upi://pay?pa=9028677700@ibl&pn=******7700&mc=0000&mode=02&purpose=00";
const address = "पिलांजे, आंगांव, ता. भिवंडी, जि. ठाणे, महाराष्ट्र 421 302";
const office = "मानसरोवर, भिवंडी, ठाणे, महाराष्ट्र 421 302";
const registration = "रजि. ठाणे / 0000068 / 2022";
const whatsapp = (message) => "https://wa.me/" + PHONE + "?text=" + encodeURIComponent(message || "नमस्ते ब्रज गौ सेवा संस्था, मैं गोसेवा में सहयोग करना चाहता हूँ।");
const maps = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent("ब्रज गौ सेवा संस्था, पिलांजे, आंगांव, भिवंडी, महाराष्ट्र 421302");

const navItems = [
  ["home", "होम"],
  ["about", "हमारे बारे में"],
  ["seva", "गौ सेवा"],
  ["gaushala", "हमारी गौशाला"],
  ["gallery", "गैलरी"],
  ["support", "सहयोग करें"],
  ["contact", "संपर्क करें"]
];

const services = [
  ["🍚", "भोजन और चारा", "गोमाता के दैनिक भोजन और चारे की व्यवस्था में सहयोग।"],
  ["🩺", "उपचार और दवा", "बीमार या घायल गोवंश की चिकित्सा और देखभाल में सहायता।"],
  ["🛖", "आश्रय और सुरक्षा", "शेड, साफ-सफाई और सुरक्षित रहने की सुविधाओं का विकास।"],
  ["💧", "पानी और स्वच्छता", "स्वच्छ जल तथा गौशाला की बेहतर स्वच्छता व्यवस्था।"],
  ["🏡", "गौशाला विकास", "भविष्य की जरूरतों के लिए सुविधाओं और आधारभूत ढाँचे का विकास।"],
  ["🤲", "स्वयंसेवा", "समय देकर सेवा करना भी एक बहुत बड़ा सहयोग है।"]
];


function App() {
  const [menu, setMenu] = useState(false);

  return (
    <div>
      <header className="navbar">
        <a href="#home" className="logo-link">
          <img src="/images/brij-gau-seva-logo.png" alt="ब्रज गौ सेवा संस्था" />
        </a>

        <nav className={menu ? "nav-links show" : "nav-links"}>
          {navItems.map(function(item) {
            return (
              <a key={item[0]} href={"#" + item[0]} onClick={() => setMenu(false)}>
                {item[1]}
              </a>
            );
          })}
        </nav>

        <a className="header-button" href={whatsapp()}>
          💬 हमें जुड़ें
        </a>

        <button className="menu-button" onClick={() => setMenu(!menu)} aria-label="Menu">
          {menu ? "✕" : "☰"}
        </button>
      </header>

      <section id="home" className="hero">
        <img className="hero-photo" src="/images/gallery/feeding-seva.jpg" alt="गोसेवा में भोजन कराती हुई गाय" />
        <div className="hero-shade"></div>
        <img className="hero-watermark" src="/images/brij-gau-seva-logo.png" alt="" />

        <div className="hero-content">
          <div className="eyebrow">॥ जय गोमाता ॥</div>
          <h1>एक रोटी,<br /><span>एक जीवन का सहारा।</span></h1>
          <div className="ornament">✦ ───── ❈ ───── ✦</div>
          <p><strong>हर गोमाता बोलकर मदद नहीं माँग सकती।</strong><br />
            ब्रज गौ सेवा संस्था का संकल्प है कि बेसहारा और असहाय गोवंश को भोजन, पानी, उपचार, सुरक्षित आश्रय और सम्मान मिल सके।
          </p>
          <div className="buttons">
            <a className="button green" href={whatsapp()}>❤️ गो सेवा में सहयोग करें</a>
            <a className="button white" href="#about">हमारे बारे में जानें →</a>
          </div>
        </div>

        <div className="hero-badge">🙏 <b>आपका सहयोग</b><small>गोमाता के लिए सहारा</small></div>
      </section>

      <section className="service-strip">
        <div>🍚 <b>भोजन सेवा</b><small>भोजन और चारे की व्यवस्था</small></div>
        <div>🩺 <b>चिकित्सा सेवा</b><small>उपचार और देखभाल</small></div>
        <div>🛖 <b>सुरक्षित आश्रय</b><small>स्वच्छ वातावरण</small></div>
        <div>💧 <b>जल सेवा</b><small>स्वच्छ पानी</small></div>
        <div>🏡 <b>गौशाला विकास</b><small>बेहतर सुविधाएँ</small></div>
      </section>

      <section id="about" className="section two-column">
        <div className="image-card"><img src="/images/gallery/cow-calves.jpg" alt="गोमाता और बछड़े" /></div>
        <div>
          <div className="eyebrow">हमारा उद्देश्य</div>
          <h2>जहाँ इंसान<br /><span>सहारा बनता है।</span></h2>
          <p>ब्रज गौ सेवा संस्था केवल एक गौशाला नहीं, बल्कि एक ऐसा सुरक्षित स्थान बनाने का प्रयास है जहाँ असहाय गोमाता को भोजन, पानी, उपचार और सम्मान मिल सके।</p>
          <p>हमारा प्रयास है कि सेवा के साथ गौशाला की सुविधाएँ भी लगातार बेहतर हों, ताकि जरूरतमंद गोवंश के लिए सुरक्षित और सम्मानजनक आश्रय बना रहे।</p>
          <blockquote>“जिसे बोलकर मदद माँगना नहीं आता,<br /><b>उसके लिए हम आवाज़ बनें।</b>”</blockquote>
        </div>
      </section>

      <section id="seva" className="section beige">
        <div className="section-title">
          <div className="eyebrow">गौ सेवा</div>
          <h2>आपका सहयोग,<br /><span>किसी के जीवन का सहारा।</span></h2>
          <p>सेवा के कई रूप हैं। आपका समय, श्रम, सहयोग या आशीर्वाद — हर मदद महत्वपूर्ण है।</p>
        </div>
        <div className="cards">
          {services.map(function(service) {
            return (
              <article key={service[1]}>
                <div className="card-icon">{service[0]}</div>
                <h3>{service[1]}</h3>
                <p>{service[2]}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section id="gaushala" className="section two-column">
        <div>
          <div className="eyebrow">हमारी गौशाला</div>
          <h2>सेवा आज की ही नहीं,<br /><span>कल की भी जिम्मेदारी है।</span></h2>
          <p>एक अच्छी गौशाला के लिए भोजन के साथ सुरक्षित आश्रय, स्वच्छ पानी, साफ वातावरण, चिकित्सा सुविधा और मजबूत आधारभूत व्यवस्था भी जरूरी है।</p>
          <p>इसीलिए आपका सहयोग दैनिक सेवा के साथ गौशाला के विकास में भी महत्वपूर्ण भूमिका निभाता है।</p>
          <a className="button green" href={whatsapp("नमस्ते ब्रज गौ सेवा संस्था, मैं गौशाला के विकास में सहयोग करना चाहता हूँ।")}>गौशाला विकास में सहयोग करें →</a>
        </div>
        <div className="collage">
          <img src="/images/gallery/cow-and-calf.jpg" alt="गोमाता और बछड़ा" />
          <img src="/images/gallery/resting-cows.jpg" alt="गोवंश के लिए आश्रय" />
          <img src="/images/gallery/gaushala-cows.jpg" alt="गौशाला" />
          <img src="/images/gallery/peaceful-cow.jpg" alt="गोमाता" />
        </div>
      </section>

      <section id="support" className="support">
        <div className="support-box">
          <div className="heart">♥</div>
          <div>
            <div className="eyebrow">आपका सहयोग अमूल्य है</div>
            <h2>एक छोटा सा सहयोग,<br /><span>एक बड़ा बदलाव ला सकता है।</span></h2>
            <p>दान, सेवा या गौशाला विकास में सहयोग के लिए सीधे WhatsApp पर हमसे जुड़ें। हम आपको वर्तमान जरूरतों और सहयोग के तरीकों की जानकारी देंगे।</p>
            <a className="button green" href={whatsapp()}>💬 WhatsApp पर सहयोग करें</a>
          </div>
        </div>
      </section>

      <section id="contact" className="section contact">
        <div className="contact-box">
          <div>
            <div className="eyebrow">संपर्क करें</div>
            <h2>आइए,<br /><span>गोसेवा से जुड़ें।</span></h2>
            <p>दान, सेवा, स्वयंसेवा, गौशाला विकास या किसी भी जानकारी के लिए सीधे WhatsApp पर हमसे जुड़ें।</p>

            <div className="president">
              <div className="label">अध्यक्ष</div>
              <div className="name">बजरंग देव तिवारी</div>
              <div className="title">मुरारी महाराज</div>
              <a href="tel:+918668832419">मो. 8668832419</a>
            </div>

            <div className="buttons">
              <a className="button green" href={whatsapp("नमस्ते ब्रज गौ सेवा संस्था, मुझे जानकारी चाहिए।")}>💬 WhatsApp पर बात करें</a>
              <a className="button white" href={maps} target="_blank" rel="noreferrer">📍 Google Maps पर रास्ता देखें</a>
            </div>
          </div>

          <div className="details">
            <div><span>📍</span><section><b>गौशाला का स्थान</b><p>{address}</p></section></div>
            <div><span>🏢</span><section><b>कार्यालय</b><p>{office}</p></section></div>
            <div><span>📜</span><section><b>पंजीकरण</b><p>{registration}</p></section></div>
            <div><span>💬</span><section><b>मोबाइल / WhatsApp</b><p>8668832419</p></section></div>
          </div>
        </div>
      </section>

      <footer>
        <div className="footer-top">
          <img src="/images/brij-gau-seva-logo.png" alt="ब्रज गौ सेवा संस्था" />
          <div><b>“गो सेवा ही सच्ची सेवा है।”</b><small>आपका सहयोग • हमारी सेवा • गोमाता का सहारा</small></div>
          <a href={whatsapp()}>💬 WhatsApp पर जुड़ें</a>
        </div>
        <div className="footer-president"><strong>अध्यक्ष: बजरंग देव तिवारी</strong> • मुरारी महाराज • मो. 8668832419</div>
        <div className="copyright">© 2026 ब्रज गौ सेवा संस्था • {address} • {registration}</div>
      <div className="creator-credit">Website created by <strong>Sumit Agarwal</strong> · <a href="tel:7666911191">7666911191</a></div></footer>

      <a className="floating-donate" href={UPI_DONATE} aria-label="Donate Now">❤️ <span>Donate Now</span></a>
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);
