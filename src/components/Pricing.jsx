function Pricing() {
  return (
    <>
      <section className="download">
        <div className="container download-wrapper">
          <div className="download-text">
            <h2>Get our software</h2>
            <p>
              The source of powerful world and making your future sure. It's a
              straight forward software for you.
            </p>
            <p>
              The source of powerful world and making future sure. It's a
              straight forward software. Paired with dynamic image of the actual
              tool and the performance.
            </p>
            <button className="download-btn">Download now</button>
          </div>
          <img src="/images/1458 copy 1.png" alt="" />
        </div>
      </section>
      <section className="pricing-section">
        <div className="pricing-bg-circle pricing-bg-circle--left"></div>
        <div className="pricing-bg-circle pricing-bg-circle--right"></div>
        <div className="container">
          <div className="pricing-cards">
            <div className="pricing-card">
              <div className="pricing-card__top">
                <h3 className="pricing-card__name">BASIC PLAN</h3>
                <h2 className="pricing-card__price">$0</h2>
              </div>
              <div className="pricing-card__body">
                <div className="pricing-row">
                  <span className="pricing-row__left active">
                    Limited Access Library
                  </span>
                  <span className="pricing-row__right">Yes</span>
                </div>
                <div className="pricing-row">
                  <span className="pricing-row__left disabled">
                    100+ HTML UI Elements
                  </span>
                  <span className="pricing-row__right muted">No</span>
                </div>
                <div className="pricing-row">
                  <span className="pricing-row__left disabled">
                    Hotline Support 24/7
                  </span>
                  <span className="pricing-row__right muted">No</span>
                </div>
                <div className="pricing-row">
                  <span className="pricing-row__left disabled">
                    API & extension support
                  </span>
                  <span className="pricing-row__right muted">No</span>
                </div>
              </div>
              <div className="pricing-card__bottom">
                <button className="pricing-btn pricing-btn--outline">
                  Buy Plan
                </button>
              </div>
            </div>
            <div className="pricing-card pricing-card--active">
              <div className="pricing-card__top">
                <h3 className="pricing-card__name">PREMIUM PLAN</h3>
                <h2 className="pricing-card__price">$130</h2>
              </div>
              <div className="pricing-card__body">
                <div className="pricing-row">
                  <span className="pricing-row__left active">
                    Limited Access Library
                  </span>
                  <span className="pricing-row__right">Yes</span>
                </div>
                <div className="pricing-row">
                  <span className="pricing-row__left active">
                    100+ HTML UI Elements
                  </span>
                  <span className="pricing-row__right">Yes</span>
                </div>
                <div className="pricing-row">
                  <span className="pricing-row__left disabled">
                    Hotline Support 24/7
                  </span>
                  <span className="pricing-row__right muted">No</span>
                </div>
                <div className="pricing-row">
                  <span className="pricing-row__left disabled">
                    API & extension support
                  </span>
                  <span className="pricing-row__right muted">No</span>
                </div>
              </div>
              <div className="pricing-card__bottom">
                <button className="pricing-btn pricing-btn--fill">
                  Buy Plan
                </button>
              </div>
            </div>
            <div className="pricing-card">
              <div className="pricing-card__top">
                <h3 className="pricing-card__name">ULTIMATE PLAN</h3>
                <h2 className="pricing-card__price">$210</h2>
              </div>
              <div className="pricing-card__body">
                <div className="pricing-row">
                  <span className="pricing-row__left active">
                    Limited Access Library
                  </span>
                  <span className="pricing-row__right">Yes</span>
                </div>
                <div className="pricing-row">
                  <span className="pricing-row__left active">
                    100+ HTML UI Elements
                  </span>
                  <span className="pricing-row__right">Yes</span>
                </div>
                <div className="pricing-row">
                  <span className="pricing-row__left active">
                    Hotline Support 24/7
                  </span>
                  <span className="pricing-row__right">Yes</span>
                </div>
                <div className="pricing-row">
                  <span className="pricing-row__left active">
                    API & extension support
                  </span>
                  <span className="pricing-row__right">Yes</span>
                </div>
              </div>
              <div className="pricing-card__bottom">
                <button className="pricing-btn pricing-btn--outline">
                  Buy Plan
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Pricing;
