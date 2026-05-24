import React, { useEffect } from 'react'

export default function App() {

  useEffect(() => {
    // Dynamically load jQuery and Owl Carousel since they are external scripts
    const $ = window.$

    if (!$) {
      console.warn('jQuery not loaded yet')
      return
    }

    // Initialize all owl carousels
    if ($('.causes-one__carousel').length) {
      $('.causes-one__carousel').owlCarousel({
        loop: true,
        margin: 30,
        nav: false,
        dots: true,
        autoplay: true,
        autoplayTimeout: 5000,
        responsive: {
          0:    { items: 1 },
          768:  { items: 2 },
          1200: { items: 3 },
        }
      })
    }

    if ($('.gallery-one__carousel').length) {
      $('.gallery-one__carousel').owlCarousel({
        loop: true,
        margin: 20,
        nav: false,
        dots: false,
        autoplay: true,
        autoplayTimeout: 3000,
        responsive: {
          0:    { items: 1 },
          600:  { items: 2 },
          900:  { items: 3 },
          1200: { items: 5 },
        }
      })
    }

    if ($('.testimonial-one__carousel').length) {
      $('.testimonial-one__carousel').owlCarousel({
        loop: true,
        margin: 30,
        nav: true,
        dots: false,
        autoplay: true,
        autoplayTimeout: 5000,
        navText: [
          '<span class="icon-right-arrow left"></span>',
          '<span class="icon-right-arrow"></span>',
        ],
        responsive: {
          0:    { items: 1 },
          768:  { items: 2 },
        }
      })
    }

    if ($('.brand-one__carousel').length) {
      $('.brand-one__carousel').owlCarousel({
        loop: true,
        margin: 0,
        nav: false,
        dots: false,
        autoplay: true,
        autoplaySpeed: 5000,
        autoplayTimeout: 5000,
        responsive: {
          0:    { items: 2 },
          480:  { items: 3 },
          768:  { items: 4 },
          1200: { items: 5 },
        }
      })
    }

    // Initialize Swiper for main slider
    if (window.Swiper) {
      new window.Swiper('.thm-swiper__slider', {
        slidesPerView: 1,
        loop: true,
        effect: 'fade',
        pagination: {
          el: '#main-slider-pagination',
          type: 'bullets',
          clickable: true,
        },
        navigation: {
          nextEl: '#main-slider__swiper-button-next',
          prevEl: '#main-slider__swiper-button-prev',
        },
        autoplay: { delay: 5000 },
      })
    }

    // Cleanup on unmount — destroy carousels so they don't double-init
    return () => {
      const carousels = [
        '.causes-one__carousel',
        '.gallery-one__carousel',
        '.testimonial-one__carousel',
        '.brand-one__carousel',
      ]
      carousels.forEach(selector => {
        if ($(selector).data('owl.carousel')) {
          $(selector).trigger('destroy.owl.carousel')
        }
      })
    }
  }, []) // empty array = run once after first render, same as componentDidMount

  return (
    <div className="body">
      <div className="preloader" style={{ display: 'none' }}>
        <img className="preloader__image" width="60" src="./Home One __ Halpes __ HTML Template For Donation Services_files/loader.png" alt="" />
      </div>

      <div className="page-wrapper">

        {/* HEADER */}
        <header className="main-header clearfix">
          <div className="main-header__logo">
            <a href="https://pixydrops.com/halpes/index.html">
              <img src="./Home One __ Halpes __ HTML Template For Donation Services_files/logo-1.png" alt="" />
            </a>
          </div>
          <div className="main-menu-wrapper">
            <div className="main-menu-wrapper__top">
              <div className="main-menu-wrapper__top-inner">
                <div className="main-menu-wrapper__left">
                  <div className="main-menu-wrapper__left-content">
                    <div className="main-menu-wrapper__left-text">
                      <p>Welcome to the Charity &amp; Donation Theme</p>
                    </div>
                    <div className="main-menu-wrapper__left-email-box">
                      <div className="icon">
                        <i className="fas fa-envelope"></i>
                      </div>
                      <div className="email">
                        <a href="mailto:needhelp@company.com">needhelp@company.com</a>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="main-menu-wrapper__right">
                  <div className="main-menu-wrapper__right-social">
                    <a href="https://pixydrops.com/halpes/index.html#"><i className="fab fa-twitter"></i></a>
                    <a href="https://pixydrops.com/halpes/index.html#"><i className="fab fa-facebook-square"></i></a>
                    <a href="https://pixydrops.com/halpes/index.html#"><i className="fab fa-dribbble"></i></a>
                    <a href="https://pixydrops.com/halpes/index.html#"><i className="fab fa-instagram"></i></a>
                  </div>
                </div>
              </div>
            </div>
            <div className="main-menu-wrapper__bottom">
              <nav className="main-menu">
                <div className="main-menu__inner">
                  <a href="https://pixydrops.com/halpes/index.html#" className="mobile-nav__toggler"><i className="fa fa-bars"></i></a>
                  <ul className="main-menu__list">
                    <li className="dropdown current">
                      <a href="https://pixydrops.com/halpes/index.html">Home</a>
                      <ul>
                        <li className="current"><a href="https://pixydrops.com/halpes/index.html">Home One</a></li>
                        <li><a href="https://pixydrops.com/halpes/index2.html">Home Two</a></li>
                        <li><a href="https://pixydrops.com/halpes/index3.html">Home Three</a></li>
                        <li className="dropdown">
                          <a href="https://pixydrops.com/halpes/index.html#">Header Styles</a>
                          <ul>
                            <li className="current"><a href="https://pixydrops.com/halpes/index.html">Header One</a></li>
                            <li className="current"><a href="https://pixydrops.com/halpes/index.html">Header Two</a></li>
                            <li className="current"><a href="https://pixydrops.com/halpes/index.html">Header Three</a></li>
                          </ul>
                        </li>
                      </ul>
                    </li>
                    <li className="dropdown">
                      <a href="https://pixydrops.com/halpes/index.html#">Pages</a>
                      <ul>
                        <li><a href="https://pixydrops.com/halpes/about.html">About</a></li>
                        <li><a href="https://pixydrops.com/halpes/volunteers.html">Volunteers</a></li>
                        <li><a href="https://pixydrops.com/halpes/gallery.html">Gallery</a></li>
                        <li><a href="https://pixydrops.com/halpes/become-volunteer.html">Become a Volunteer</a></li>
                      </ul>
                    </li>
                    <li className="dropdown">
                      <a href="https://pixydrops.com/halpes/index.html#">Donations</a>
                      <ul>
                        <li><a href="https://pixydrops.com/halpes/causes.html">Causes</a></li>
                        <li><a href="https://pixydrops.com/halpes/causes-details.html">Causes Details</a></li>
                      </ul>
                    </li>
                    <li className="dropdown">
                      <a href="https://pixydrops.com/halpes/index.html#">Events</a>
                      <ul>
                        <li><a href="https://pixydrops.com/halpes/events.html">Events</a></li>
                        <li><a href="https://pixydrops.com/halpes/event-details.html">Event Details</a></li>
                      </ul>
                    </li>
                    <li className="dropdown">
                      <a href="https://pixydrops.com/halpes/index.html#">News</a>
                      <ul>
                        <li><a href="https://pixydrops.com/halpes/news.html">News</a></li>
                        <li><a href="https://pixydrops.com/halpes/news-details.html">News Details</a></li>
                      </ul>
                    </li>
                    <li><a href="https://pixydrops.com/halpes/contact.html">Contact</a></li>
                  </ul>
                  <div className="main-menu__right">
                    <a href="https://pixydrops.com/halpes/index.html#" className="main-menu__search search-toggler icon-magnifying-glass"></a>
                    <a href="https://pixydrops.com/halpes/index.html#" className="main-menu__cart icon-shopping-cart"></a>
                    <div className="main-menu__phone-contact">
                      <div className="main-menu__phone-icon"><span className="icon-chat"></span></div>
                      <div className="main-menu__phone-number">
                        <p>Call Anytime</p>
                        <a href="tel:92 666 888 0000">92 666 888 0000</a>
                      </div>
                    </div>
                    <a href="https://pixydrops.com/halpes/causes-details.html" className="main-menu__donate-btn">
                      <i className="fa fa-heart"></i>Donate
                    </a>
                  </div>
                </div>
              </nav>
            </div>
          </div>
        </header>

        {/* STICKY HEADER */}
        <div className="stricky-header stricked-menu main-menu stricky-fixed">
          <div className="sticky-header__content">
            <div className="main-menu__inner">
              <a href="https://pixydrops.com/halpes/index.html#" className="mobile-nav__toggler"><i className="fa fa-bars"></i></a>
              <ul className="main-menu__list">
                <li className="dropdown current">
                  <a href="https://pixydrops.com/halpes/index.html">Home</a>
                  <ul>
                    <li className="current"><a href="https://pixydrops.com/halpes/index.html">Home One</a></li>
                    <li><a href="https://pixydrops.com/halpes/index2.html">Home Two</a></li>
                    <li><a href="https://pixydrops.com/halpes/index3.html">Home Three</a></li>
                    <li className="dropdown">
                      <a href="https://pixydrops.com/halpes/index.html#">Header Styles</a>
                      <ul>
                        <li className="current"><a href="https://pixydrops.com/halpes/index.html">Header One</a></li>
                        <li className="current"><a href="https://pixydrops.com/halpes/index.html">Header Two</a></li>
                        <li className="current"><a href="https://pixydrops.com/halpes/index.html">Header Three</a></li>
                      </ul>
                    </li>
                  </ul>
                </li>
                <li className="dropdown">
                  <a href="https://pixydrops.com/halpes/index.html#">Pages</a>
                  <ul>
                    <li><a href="https://pixydrops.com/halpes/about.html">About</a></li>
                    <li><a href="https://pixydrops.com/halpes/volunteers.html">Volunteers</a></li>
                    <li><a href="https://pixydrops.com/halpes/gallery.html">Gallery</a></li>
                    <li><a href="https://pixydrops.com/halpes/become-volunteer.html">Become a Volunteer</a></li>
                  </ul>
                </li>
                <li className="dropdown">
                  <a href="https://pixydrops.com/halpes/index.html#">Donations</a>
                  <ul>
                    <li><a href="https://pixydrops.com/halpes/causes.html">Causes</a></li>
                    <li><a href="https://pixydrops.com/halpes/causes-details.html">Causes Details</a></li>
                  </ul>
                </li>
                <li className="dropdown">
                  <a href="https://pixydrops.com/halpes/index.html#">Events</a>
                  <ul>
                    <li><a href="https://pixydrops.com/halpes/events.html">Events</a></li>
                    <li><a href="https://pixydrops.com/halpes/event-details.html">Event Details</a></li>
                  </ul>
                </li>
                <li className="dropdown">
                  <a href="https://pixydrops.com/halpes/index.html#">News</a>
                  <ul>
                    <li><a href="https://pixydrops.com/halpes/news.html">News</a></li>
                    <li><a href="https://pixydrops.com/halpes/news-details.html">News Details</a></li>
                  </ul>
                </li>
                <li><a href="https://pixydrops.com/halpes/contact.html">Contact</a></li>
              </ul>
              <div className="main-menu__right">
                <a href="https://pixydrops.com/halpes/index.html#" className="main-menu__search search-toggler icon-magnifying-glass"></a>
                <a href="https://pixydrops.com/halpes/index.html#" className="main-menu__cart icon-shopping-cart"></a>
                <div className="main-menu__phone-contact">
                  <div className="main-menu__phone-icon"><span className="icon-chat"></span></div>
                  <div className="main-menu__phone-number">
                    <p>Call Anytime</p>
                    <a href="tel:92 666 888 0000">92 666 888 0000</a>
                  </div>
                </div>
                <a href="https://pixydrops.com/halpes/causes-details.html" className="main-menu__donate-btn">
                  <i className="fa fa-heart"></i>Donate
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* MAIN SLIDER */}
          
          <section className="main-slider">
              <div className="swiper-container thm-swiper__slider swiper-container-fade swiper-container-initialized swiper-container-horizontal"
                data-swiper-options='{"slidesPerView":1,"loop":true,"effect":"fade","pagination":{"el":"#main-slider-pagination","type":"bullets","clickable":true},"navigation":{"nextEl":"#main-slider__swiper-button-next","prevEl":"#main-slider__swiper-button-prev"},"autoplay":{"delay":5000}}'>
                <div className="swiper-wrapper">

                  <div className="swiper-slide" style={{ position: 'relative' }} data-swiper-slide-index="0">
                    <div className="image-layer" style={{ backgroundImage: 'url(assets/images/backgrounds/main-slider-1-1.jpg)' }}></div>
                    <div className="image-layer-overlay"></div>
                    <div className="container">
                      <div className="row">
                        <div className="col-lg-8">
                          <div className="main-slider__content">
                            <p>Helping Them Today</p>
                            <h2>Help the <span style={{ position: 'relative', zIndex: 10, display: 'inline-block' }}>Poor
                              <img src="./Home One __ Halpes __ HTML Template For Donation Services_files/main-slider-1-shape-1.png" alt=""
                                style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', zIndex: -1, width: '120%', pointerEvents: 'none' }} />
                            </span> <br /> in Need</h2>
                            <a href="#" className="thm-btn"><i className="fas fa-arrow-circle-right"></i>Learn More</a>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="swiper-slide" style={{ position: 'relative' }} data-swiper-slide-index="1">
                    <div className="image-layer" style={{ backgroundImage: 'url(assets/images/backgrounds/main-slider-2-1.jpg)' }}></div>
                    <div className="image-layer-overlay"></div>
                    <div className="container">
                      <div className="row">
                        <div className="col-lg-8">
                          <div className="main-slider__content">
                            <p>Helping Them Today</p>
                            <h2>Help the <span style={{ position: 'relative', zIndex: 10, display: 'inline-block' }}>Poor
                              <img src="./Home One __ Halpes __ HTML Template For Donation Services_files/main-slider-1-shape-1.png" alt=""
                                style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', zIndex: -1, width: '120%', pointerEvents: 'none' }} />
                            </span> <br /> in Need</h2>
                            <a href="#" className="thm-btn"><i className="fas fa-arrow-circle-right"></i>Learn More</a>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="swiper-slide" style={{ position: 'relative' }} data-swiper-slide-index="2">
                    <div className="image-layer" style={{ backgroundImage: 'url(assets/images/backgrounds/main-slider-3-1.jpg)' }}></div>
                    <div className="image-layer-overlay"></div>
                    <div className="container">
                      <div className="row">
                        <div className="col-lg-8">
                          <div className="main-slider__content">
                            <p>Helping Them Today</p>
                            <h2>Help the <span style={{ position: 'relative', zIndex: 10, display: 'inline-block' }}>Poor
                              <img src="./Home One __ Halpes __ HTML Template For Donation Services_files/main-slider-1-shape-1.png" alt=""
                                style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', zIndex: -1, width: '120%', pointerEvents: 'none' }} />
                            </span> <br /> in Need</h2>
                            <a href="#" className="thm-btn"><i className="fas fa-arrow-circle-right"></i>Learn More</a>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                </div>

                <div className="main-slider__counter">
                  <ul className="main-slider__counter-box list-unstyled">
                    <li>
                      <h3 className="main-sldier__counter-digit">4390</h3>
                      <span className="main-slider__counter-text">Volunteers are Available</span>
                    </li>
                    <li>
                      <h3 className="main-sldier__counter-digit">8900</h3>
                      <span className="main-slider__counter-text">Funds Raised by People</span>
                    </li>
                  </ul>
                </div>

                <div className="swiper-pagination" id="main-slider-pagination"></div>

                <div className="main-slider__nav">
                  <div className="swiper-button-prev" id="main-slider__swiper-button-next" tabIndex="0" role="button" aria-label="Next slide">
                    <i className="icon-right-arrow icon-left-arrow"></i>
                  </div>
                  <div className="swiper-button-next" id="main-slider__swiper-button-prev" tabIndex="0" role="button" aria-label="Previous slide">
                    <i className="icon-right-arrow"></i>
                  </div>
                </div>

              </div>
          </section>

        {/* WELCOME ONE */}
        <section className="welcome-one">
          <div className="container">
            <div className="row">
              <div className="col-xl-6 col-lg-6">
                <div className="welcome-one__left">
                  <div className="welcome-one__img-box">
                    <img src="./Home One __ Halpes __ HTML Template For Donation Services_files/welcome-one-img-1.jpg" alt="" />
                    <div className="welcome-one__img-box-2">
                      <img src="./Home One __ Halpes __ HTML Template For Donation Services_files/welcome-one-img-2.jpg" alt="" />
                    </div>
                    <h2 className="welcome-one__bottom-text">Helping Today</h2>
                    <div className="welcome-one__heart-icon">
                      <img src="./Home One __ Halpes __ HTML Template For Donation Services_files/welcome-one-heart-icon.png" alt="" />
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-xl-6 col-lg-6">
                <div className="welcome-one__right">
                  <div className="section-title text-left">
                    <span className="section-title__tagline">Welcome to Charity</span>
                    <h2 className="section-title__title">Helping each other can make world better</h2>
                  </div>
                  <p className="welcome-one__right-text">Lorem ipsum dolor sit amet, consectetur notted adipisicing elit sed do eiusmod tempor incididunt ut labore et simply free text dolore magna aliqua lonm andhn.</p>
                  <div className="welcome-one__our-mission-and-story">
                    <div className="welcome-one__mission-and-story-single">
                      <h3><i className="fas fa-arrow-circle-right"></i>Our Mission</h3>
                      <p className="welcome-one__our-mission-and-story-text">Lorem ipsum dolor sit amet not is consectetur notted.</p>
                    </div>
                    <div className="welcome-one__mission-and-story-single">
                      <h3><i className="fas fa-arrow-circle-right"></i>Our Story</h3>
                      <p className="welcome-one__our-mission-and-story-text">Lorem ipsum dolor sit amet not is consectetur notted.</p>
                    </div>
                  </div>
                  <div className="welcome-one__progress">
                    <div className="welcome-one__progress-single">
                      <h4 className="welcome-one__progress-title">Charity</h4>
                      <div className="bar">
                        <div className="bar-inner count-bar counted" data-percent="83%" style={{ width: '83%' }}>
                          <div className="count-text">83%</div>
                        </div>
                      </div>
                    </div>
                    <div className="welcome-one__progress-single">
                      <h4 className="welcome-one__progress-title">Donations</h4>
                      <div className="bar">
                        <div className="bar-inner count-bar counted" data-percent="38%" style={{ width: '38%' }}>
                          <div className="count-text">38%</div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <a href="https://pixydrops.com/halpes/index.html#" className="welcome-one__btn thm-btn"><i className="fas fa-arrow-circle-right"></i>Learn More</a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CAUSES ONE — source items only, NO owl-stage-outer */}
        <section className="causes-one">
          <div className="container">
            <div className="section-title text-center">
              <span className="section-title__tagline">Latest Causes</span>
              <h2 className="section-title__title">Find the popular cause <br /> and donate them</h2>
            </div>
            <div className="row">
              <div className="col-xl-12">
                <div className="causes-one__carousel owl-theme owl-carousel">
                  <div className="causes-one__single wow fadeInLeft" data-wow-duration="1500ms">
                    <div className="causes-one__img">
                      <div className="causes-one__img-box">
                        <img src="./Home One __ Halpes __ HTML Template For Donation Services_files/causes-one-img-1.jpg" alt="" />
                        <a href="https://pixydrops.com/halpes/index.html#"><i className="fa fa-plus"></i></a>
                      </div>
                      <div className="causes-one__category"><span>Medical</span></div>
                    </div>
                    <div className="causes-one__content">
                      <h3 className="causes-one__title"><a href="https://pixydrops.com/halpes/causes-details.html">Raise Fund for Clean &amp; Healthy Water</a></h3>
                      <p className="causes-one__text">There are not many of passages of lorem ipsum avail isn alteration donationa in form simply free.</p>
                    </div>
                    <div className="causes-one__progress">
                      <div className="bar"><div className="bar-inner count-bar" data-percent="36%"><div className="count-text">36%</div></div></div>
                      <div className="causes-one__goals">
                        <p><span>$25,270</span> Raised</p>
                        <p><span>$30,000</span> Goal</p>
                      </div>
                    </div>
                  </div>
                  <div className="causes-one__single wow fadeInUp" data-wow-duration="1500ms" data-wow-delay="100ms">
                    <div className="causes-one__img">
                      <div className="causes-one__img-box">
                        <img src="./Home One __ Halpes __ HTML Template For Donation Services_files/causes-one-img-2.jpg" alt="" />
                        <a href="https://pixydrops.com/halpes/index.html#"><i className="fa fa-plus"></i></a>
                      </div>
                      <div className="causes-one__category"><span>Medical</span></div>
                    </div>
                    <div className="causes-one__content">
                      <h3 className="causes-one__title"><a href="https://pixydrops.com/halpes/causes-details.html">School Counseling for Children</a></h3>
                      <p className="causes-one__text">There are not many of passages of lorem ipsum avail isn alteration donationa in form simply free.</p>
                    </div>
                    <div className="causes-one__progress">
                      <div className="bar"><div className="bar-inner count-bar" data-percent="36%"><div className="count-text">36%</div></div></div>
                      <div className="causes-one__goals">
                        <p><span>$25,270</span> Raised</p>
                        <p><span>$30,000</span> Goal</p>
                      </div>
                    </div>
                  </div>
                  <div className="causes-one__single wow fadeInRight" data-wow-duration="1500ms" data-wow-delay="200ms">
                    <div className="causes-one__img">
                      <div className="causes-one__img-box">
                        <img src="./Home One __ Halpes __ HTML Template For Donation Services_files/causes-one-img-3.jpg" alt="" />
                        <a href="https://pixydrops.com/halpes/index.html#"><i className="fa fa-plus"></i></a>
                      </div>
                      <div className="causes-one__category"><span>Medical</span></div>
                    </div>
                    <div className="causes-one__content">
                      <h3 className="causes-one__title"><a href="https://pixydrops.com/halpes/causes-details.html">Fundrising for Early Childhood Rise</a></h3>
                      <p className="causes-one__text">There are not many of passages of lorem ipsum avail isn alteration donationa in form simply free.</p>
                    </div>
                    <div className="causes-one__progress">
                      <div className="bar"><div className="bar-inner count-bar" data-percent="36%"><div className="count-text">36%</div></div></div>
                      <div className="causes-one__goals">
                        <p><span>$25,270</span> Raised</p>
                        <p><span>$30,000</span> Goal</p>
                      </div>
                    </div>
                  </div>
                  <div className="causes-one__single wow fadeInLeft" data-wow-duration="1500ms">
                    <div className="causes-one__img">
                      <div className="causes-one__img-box">
                        <img src="./Home One __ Halpes __ HTML Template For Donation Services_files/causes-one-img-1.jpg" alt="" />
                        <a href="https://pixydrops.com/halpes/index.html#"><i className="fa fa-plus"></i></a>
                      </div>
                      <div className="causes-one__category"><span>Medical</span></div>
                    </div>
                    <div className="causes-one__content">
                      <h3 className="causes-one__title"><a href="https://pixydrops.com/halpes/causes-details.html">Promoting The Rights of Children</a></h3>
                      <p className="causes-one__text">There are not many of passages of lorem ipsum avail isn alteration donationa in form simply free.</p>
                    </div>
                    <div className="causes-one__progress">
                      <div className="bar"><div className="bar-inner count-bar" data-percent="36%"><div className="count-text">36%</div></div></div>
                      <div className="causes-one__goals">
                        <p><span>$25,270</span> Raised</p>
                        <p><span>$30,000</span> Goal</p>
                      </div>
                    </div>
                  </div>
                  <div className="causes-one__single wow fadeInUp" data-wow-duration="1500ms" data-wow-delay="100ms">
                    <div className="causes-one__img">
                      <div className="causes-one__img-box">
                        <img src="./Home One __ Halpes __ HTML Template For Donation Services_files/causes-one-img-2.jpg" alt="" />
                        <a href="https://pixydrops.com/halpes/index.html#"><i className="fa fa-plus"></i></a>
                      </div>
                      <div className="causes-one__category"><span>Medical</span></div>
                    </div>
                    <div className="causes-one__content">
                      <h3 className="causes-one__title"><a href="https://pixydrops.com/halpes/causes-details.html">Education for Poor Children</a></h3>
                      <p className="causes-one__text">There are not many of passages of lorem ipsum avail isn alteration donationa in form simply free.</p>
                    </div>
                    <div className="causes-one__progress">
                      <div className="bar"><div className="bar-inner count-bar" data-percent="36%"><div className="count-text">36%</div></div></div>
                      <div className="causes-one__goals">
                        <p><span>$25,270</span> Raised</p>
                        <p><span>$30,000</span> Goal</p>
                      </div>
                    </div>
                  </div>
                  <div className="causes-one__single wow fadeInRight" data-wow-duration="1500ms" data-wow-delay="200ms">
                    <div className="causes-one__img">
                      <div className="causes-one__img-box">
                        <img src="./Home One __ Halpes __ HTML Template For Donation Services_files/causes-one-img-3.jpg" alt="" />
                        <a href="https://pixydrops.com/halpes/index.html#"><i className="fa fa-plus"></i></a>
                      </div>
                      <div className="causes-one__category"><span>Medical</span></div>
                    </div>
                    <div className="causes-one__content">
                      <h3 className="causes-one__title"><a href="https://pixydrops.com/halpes/causes-details.html">Raise Fund for Clean &amp; Healthy Water</a></h3>
                      <p className="causes-one__text">There are not many of passages of lorem ipsum avail isn alteration donationa in form simply free.</p>
                    </div>
                    <div className="causes-one__progress">
                      <div className="bar"><div className="bar-inner count-bar" data-percent="36%"><div className="count-text">36%</div></div></div>
                      <div className="causes-one__goals">
                        <p><span>$25,270</span> Raised</p>
                        <p><span>$30,000</span> Goal</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* JOIN ONE */}
        <section className="join-one">
          <div className="join-one-bg jarallax" data-jarallax="" data-speed="0.2" data-imgposition="50% 0%" style={{ backgroundImage: 'none' }} data-jarallax-original-styles="background-image: url(assets/images/backgrounds/join-one-bg.jpg)"></div>
          <div className="container">
            <div className="row">
              <div className="col-xl-12">
                <div className="join-one__inner">
                  <h2 className="join-one__title">Join the community to give <br /> education for children</h2>
                  <a href="https://pixydrops.com/halpes/index.html#" className="join-one__btn thm-btn"><i className="fas fa-arrow-circle-right"></i>Learn More</a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* THREE BOXES */}
        <section className="three-boxes">
          <div className="container-box">
            <div className="row">
              <div className="col-xl-4">
                <div className="three-boxes__single">
                  <div className="three-boxes__single-bg" style={{ backgroundImage: 'url(assets/images/resources/three-boxes-img-1.jpg)' }}></div>
                  <div className="three-boxes__content">
                    <div className="three-boxes__icon"><span className="icon-fast-food"></span></div>
                    <div className="three-boxes__text-box">
                      <h2>Healthy Food</h2>
                      <p className="three-boxes__text">Lorem ipsum is simply free text available amet, consectetuer adipiscing elit. There are not many passages of ipsum.</p>
                      <a href="https://pixydrops.com/halpes/index.html#" className="three-boxes__btn"><i className="fa fa-heart"></i>Donate</a>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-xl-4">
                <div className="three-boxes__single three-boxes__single-item-two">
                  <div className="three-boxes__single-bg" style={{ backgroundImage: 'url(assets/images/resources/three-boxes-img-1.jpg)' }}></div>
                  <div className="three-boxes__content">
                    <div className="three-boxes__icon"><span className="icon-water"></span></div>
                    <div className="three-boxes__text-box">
                      <h2>Clean Water</h2>
                      <p className="three-boxes__text">Lorem ipsum is simply free text available amet, consectetuer adipiscing elit. There are not many passages of ipsum.</p>
                      <a href="https://pixydrops.com/halpes/index.html#" className="three-boxes__btn"><i className="fa fa-heart"></i>Donate</a>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-xl-4">
                <div className="three-boxes__single three-boxes__single-item-three">
                  <div className="three-boxes__single-bg" style={{ backgroundImage: 'url(assets/images/resources/three-boxes-img-1.jpg)' }}></div>
                  <div className="three-boxes__content">
                    <div className="three-boxes__icon"><span className="icon-health-check"></span></div>
                    <div className="three-boxes__text-box">
                      <h2>Medical Treatment</h2>
                      <p className="three-boxes__text">Lorem ipsum is simply free text available amet, consectetuer adipiscing elit. There are not many passages of ipsum.</p>
                      <a href="https://pixydrops.com/halpes/index.html#" className="three-boxes__btn"><i className="fa fa-heart"></i>Donate</a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* HELPING ONE */}
        <section className="helping-one">
          <div className="container">
            <div className="section-title text-center">
              <span className="section-title__tagline">Latest Causes</span>
              <h2 className="section-title__title">Find the popular cause <br /> and donate them</h2>
            </div>
            <div className="row">
              <div className="col-xl-6 col-lg-6">
                <div className="helping-one__left">
                  <h3 className="helping-one__title">We're Helping Today. Helping Tommorow</h3>
                  <p className="helping-one__text">There are many variations of passages of available but the majority have suffered alteration in some form, by injected humou or randomised words even slightly believable. All the Lorem Ipsum generators on the Internet tend.</p>
                  <ul className="helping-one__left-list list-unstyled">
                    <li>
                      <div className="helping-one__left-icon"><i className="fas fa-arrow-circle-right"></i></div>
                      <div className="helping-one__left-text"><p>Making this the first true generator on the Internet</p></div>
                    </li>
                    <li>
                      <div className="helping-one__left-icon"><i className="fas fa-arrow-circle-right"></i></div>
                      <div className="helping-one__left-text"><p>Lorem Ipsum is not simply random text</p></div>
                    </li>
                    <li>
                      <div className="helping-one__left-icon"><i className="fas fa-arrow-circle-right"></i></div>
                      <div className="helping-one__left-text"><p>If you are going to use a passage</p></div>
                    </li>
                  </ul>
                  <div className="helping-one__left-img">
                    <img src="./Home One __ Halpes __ HTML Template For Donation Services_files/helping-one-left-img.jpg" alt="" />
                    <div className="helping-one__left-icon-box"><span className="icon-heart"></span></div>
                  </div>
                </div>
              </div>
              <div className="col-xl-6 col-lg-6">
                <div className="helping-one__right">
                  <form action="https://pixydrops.com/halpes/index.html" className="helping-one__right-form">
                    <div className="row">
                      <div className="col-lg-12">
                        <div className="helping-one__right-input-box">
                          <input type="text" name="amount" placeholder="Enter Donation Amount" />
                          <div className="helping-one__right-dolar-icon"><span>$</span></div>
                        </div>
                      </div>
                      <div className="col-lg-6"><input type="text" name="name" placeholder="Your Name" /></div>
                      <div className="col-lg-6"><input type="email" name="email" placeholder="Email Address" /></div>
                      <div className="col-lg-12"><input type="text" name="phone" placeholder="Phone Number" /></div>
                      <div className="col-lg-12"><textarea name="message" placeholder="Write Message"></textarea></div>
                      <div className="col-lg-12">
                        <button type="submit" className="thm-btn helping-one__right-btn"><i className="fas fa-arrow-circle-right"></i>Continue Now</button>
                      </div>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* GALLERY ONE — source items only, NO owl-stage-outer */}
        <section className="gallery-one">
          <div className="gallery-one__container-box clearfix">
            <div className="gallery-one__carousel owl-theme owl-carousel">
              <div className="gallery-one__single">
                <div className="gallery-one__img-box">
                  <img src="./Home One __ Halpes __ HTML Template For Donation Services_files/gallery-1-1.jpg" alt="" />
                  <div className="gallery-one__hover-content-box"><h2>Child Education</h2><p>Charity</p></div>
                </div>
              </div>
              <div className="gallery-one__single">
                <div className="gallery-one__img-box">
                  <img src="./Home One __ Halpes __ HTML Template For Donation Services_files/gallery-1-2.jpg" alt="" />
                  <div className="gallery-one__hover-content-box"><h2>Child Education</h2><p>Charity</p></div>
                </div>
              </div>
              <div className="gallery-one__single">
                <div className="gallery-one__img-box">
                  <img src="./Home One __ Halpes __ HTML Template For Donation Services_files/gallery-1-3.jpg" alt="" />
                  <div className="gallery-one__hover-content-box"><h2>Child Education</h2><p>Charity</p></div>
                </div>
              </div>
              <div className="gallery-one__single">
                <div className="gallery-one__img-box">
                  <img src="./Home One __ Halpes __ HTML Template For Donation Services_files/gallery-1-4.jpg" alt="" />
                  <div className="gallery-one__hover-content-box"><h2>Child Education</h2><p>Charity</p></div>
                </div>
              </div>
              <div className="gallery-one__single">
                <div className="gallery-one__img-box">
                  <img src="./Home One __ Halpes __ HTML Template For Donation Services_files/gallery-1-5.jpg" alt="" />
                  <div className="gallery-one__hover-content-box"><h2>Child Education</h2><p>Charity</p></div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* TESTIMONIAL ONE — source items only, NO owl-stage-outer */}
        <section className="testimonial-one">
          <div className="testimonial-one-bg" style={{ backgroundImage: 'url(assets/images/backgrounds/testimonial-1-bg.jpg)' }}></div>
          <div className="container">
            <div className="row">
              <div className="col-xl-4">
                <div className="testimonial-one__left">
                  <div className="section-title text-left">
                    <span className="section-title__tagline">Our Testimonials</span>
                    <h2 className="section-title__title">What they're talking about charity</h2>
                  </div>
                </div>
              </div>
              <div className="col-xl-8">
                <div className="testimonial-one__right">
                  <div className="testimonial-one__carousel owl-theme owl-carousel">
                    <div className="testimonial-one__single">
                      <p className="testimonial-one__text">Lorem ipsum is simply free text dolor sit amet, consectetur notted adipisicing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
                      <div className="testimonial-one__client-info">
                        <div className="testimonial-one__client-img">
                          <img src="./Home One __ Halpes __ HTML Template For Donation Services_files/testimonial-1-img-1.png" alt="" />
                          <div className="testimonial-one__quote"></div>
                        </div>
                        <div className="testimonial-one__client-name"><h3>Kevin Martin</h3><p>Volunteer</p></div>
                      </div>
                    </div>
                    <div className="testimonial-one__single">
                      <p className="testimonial-one__text">Lorem ipsum is simply free text dolor sit amet, consectetur notted adipisicing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
                      <div className="testimonial-one__client-info">
                        <div className="testimonial-one__client-img">
                          <img src="./Home One __ Halpes __ HTML Template For Donation Services_files/testimonial-1-img-2.png" alt="" />
                          <div className="testimonial-one__quote"></div>
                        </div>
                        <div className="testimonial-one__client-name"><h3>Jessica Brown</h3><p>Volunteer</p></div>
                      </div>
                    </div>
                    <div className="testimonial-one__single">
                      <p className="testimonial-one__text">Lorem ipsum is simply free text dolor sit amet, consectetur notted adipisicing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
                      <div className="testimonial-one__client-info">
                        <div className="testimonial-one__client-img">
                          <img src="./Home One __ Halpes __ HTML Template For Donation Services_files/testimonial-1-img-1.png" alt="" />
                          <div className="testimonial-one__quote"></div>
                        </div>
                        <div className="testimonial-one__client-name"><h3>Jessica Brown</h3><p>Volunteer</p></div>
                      </div>
                    </div>
                    <div className="testimonial-one__single">
                      <p className="testimonial-one__text">Lorem ipsum is simply free text dolor sit amet, consectetur notted adipisicing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
                      <div className="testimonial-one__client-info">
                        <div className="testimonial-one__client-img">
                          <img src="./Home One __ Halpes __ HTML Template For Donation Services_files/testimonial-1-img-2.png" alt="" />
                          <div className="testimonial-one__quote"></div>
                        </div>
                        <div className="testimonial-one__client-name"><h3>Kevin Martin</h3><p>Volunteer</p></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* HELP THEM */}
        <section className="help-them">
          <div className="help-them-bg jarallax" data-jarallax="" data-speed="0.2" data-imgposition="50% 0%" style={{ backgroundImage: 'none' }} data-jarallax-original-styles="background-image: url(assets/images/backgrounds/help-them-bg.jpg)"></div>
          <div className="container">
            <div className="help-them__top">
              <div className="row">
                <div className="col-xl-8 col-lg-8">
                  <div className="help-them__top-content">
                    <h2 className="help-them__top-content-title">Help them whenever they are in need</h2>
                  </div>
                </div>
                <div className="col-xl-4 col-lg-4">
                  <div className="help-them__top-video-box">
                    <a href="https://www.youtube.com/watch?v=i9E_Blai8vk" className="help-them__top-video-btn video-popup"><i className="fa fa-play"></i></a>
                    <p className="help-them__top-video-text">Watch the Video</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="help-them__bottom">
              <div className="row">
                <div className="col-xl-4 col-lg-4">
                  <div className="help-them__single">
                    <div className="help-them__icon"><span className="icon-charity"></span></div>
                    <div className="help-them__text">
                      <h3>Become a Volunteer</h3>
                      <p>There are many variations of but the majority have simply free text suffered.</p>
                    </div>
                  </div>
                </div>
                <div className="col-xl-4 col-lg-4">
                  <div className="help-them__single">
                    <div className="help-them__icon"><span className="icon-generous"></span></div>
                    <div className="help-them__text">
                      <h3>Quick Fundraising</h3>
                      <p>There are many variations of but the majority have simply free text suffered.</p>
                    </div>
                  </div>
                </div>
                <div className="col-xl-4 col-lg-4">
                  <div className="help-them__single">
                    <div className="help-them__icon"><span className="icon-fundraiser"></span></div>
                    <div className="help-them__text">
                      <h3>Start Donating</h3>
                      <p>There are many variations of but the majority have simply free text suffered.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* NEWS ONE */}
        <section className="news-one">
          <div className="container">
            <div className="row">
              <div className="col-xl-8 col-lg-8">
                <div className="section-title text-left">
                  <span className="section-title__tagline">Get Daily Updates</span>
                  <h2 className="section-title__title">Latest news &amp; articles directly <br /> coming from the blog</h2>
                </div>
              </div>
              <div className="col-xl-4 col-lg-4">
                <div className="news-one__button-box">
                  <a href="https://pixydrops.com/halpes/index.html#" className="news-one__btn thm-btn"><i className="fas fa-arrow-circle-right"></i>View More</a>
                </div>
              </div>
            </div>
            <div className="row">
              <div className="col-xl-6 col-lg-6">
                <div className="news-one__left">
                  <div className="news-one__img">
                    <img src="./Home One __ Halpes __ HTML Template For Donation Services_files/news-one-img-1.jpg" alt="" />
                    <a href="https://pixydrops.com/halpes/news-details.html"><i className="fa fa-plus"></i></a>
                  </div>
                  <div className="news-one__bottom">
                    <ul className="list-unstyled news-one__meta">
                      <li>20 Jan, 2021</li>
                      <li><span>/</span></li>
                      <li><a href="https://pixydrops.com/halpes/index.html#">2 Comments</a></li>
                    </ul>
                    <h3 className="news-one__title">
                      <a href="https://pixydrops.com/halpes/news-details.html">Donation is Hope for Poor Childrens in Africa</a>
                    </h3>
                  </div>
                </div>
              </div>
              <div className="col-xl-6 col-lg-6">
                <div className="news-one__right">
                  <div className="news-one__right-single">
                    <div className="news-one__right-img">
                      <img src="./Home One __ Halpes __ HTML Template For Donation Services_files/news-one-right-img-1.jpg" alt="" />
                      <a href="https://pixydrops.com/halpes/news-details.html"><i className="fa fa-plus"></i></a>
                    </div>
                    <div className="news-one__right-content">
                      <ul className="list-unstyled news-one__right-meta">
                        <li>20 Jan, 2021</li><li><span>/</span></li>
                        <li><a href="https://pixydrops.com/halpes/index.html#">2 Comments</a></li>
                      </ul>
                      <h3 className="news-one__right-title"><a href="https://pixydrops.com/halpes/news-details.html">How Does Malnutrition Affect Children?</a></h3>
                    </div>
                  </div>
                  <div className="news-one__right-single">
                    <div className="news-one__right-img">
                      <img src="./Home One __ Halpes __ HTML Template For Donation Services_files/news-one-right-img-2.jpg" alt="" />
                      <a href="https://pixydrops.com/halpes/news-details.html"><i className="fa fa-plus"></i></a>
                    </div>
                    <div className="news-one__right-content">
                      <ul className="list-unstyled news-one__right-meta">
                        <li>20 Jan, 2021</li><li><span>/</span></li>
                        <li><a href="https://pixydrops.com/halpes/index.html#">2 Comments</a></li>
                      </ul>
                      <h3 className="news-one__right-title"><a href="https://pixydrops.com/halpes/news-details.html">Capitalize on low hanging fruit to identify</a></h3>
                    </div>
                  </div>
                  <div className="news-one__right-single">
                    <div className="news-one__right-img">
                      <img src="./Home One __ Halpes __ HTML Template For Donation Services_files/news-one-right-img-3.jpg" alt="" />
                      <a href="https://pixydrops.com/halpes/news-details.html"><i className="fa fa-plus"></i></a>
                    </div>
                    <div className="news-one__right-content">
                      <ul className="list-unstyled news-one__right-meta">
                        <li>20 Jan, 2021</li><li><span>/</span></li>
                        <li><a href="https://pixydrops.com/halpes/index.html#">2 Comments</a></li>
                      </ul>
                      <h3 className="news-one__right-title"><a href="https://pixydrops.com/halpes/news-details.html">Override the digital divide with additional</a></h3>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* BRAND ONE — source items only */}
        <section className="brand-one">
          <div className="container">
            <div className="row">
              <div className="col-xl-12">
                <div className="brand-one__carousel owl-theme owl-carousel">
                  <div className="brand-one__single"><div className="brand-one__img"><img src="./Home One __ Halpes __ HTML Template For Donation Services_files/brand-1-1.png" alt="" /></div></div>
                  <div className="brand-one__single"><div className="brand-one__img"><img src="./Home One __ Halpes __ HTML Template For Donation Services_files/brand-1-2.png" alt="" /></div></div>
                  <div className="brand-one__single"><div className="brand-one__img"><img src="./Home One __ Halpes __ HTML Template For Donation Services_files/brand-1-3.png" alt="" /></div></div>
                  <div className="brand-one__single"><div className="brand-one__img"><img src="./Home One __ Halpes __ HTML Template For Donation Services_files/brand-1-4.png" alt="" /></div></div>
                  <div className="brand-one__single"><div className="brand-one__img"><img src="./Home One __ Halpes __ HTML Template For Donation Services_files/brand-1-5.png" alt="" /></div></div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FOOTER */}
        <footer className="site-footer">
          <div className="site-footer-bg" style={{ backgroundImage: 'url(assets/images/backgrounds/footer-bg.jpg)' }}></div>
          <div className="container">
            <div className="site-footer__top">
              <div className="row">
                <div className="col-xl-3 col-lg-6 col-md-6 wow fadeInUp" data-wow-delay="100ms">
                  <div className="footer-widget__column footer-widget__about">
                    <h3 className="footer-widget__title">About</h3>
                    <p className="footer-widget__text">Lorem ipsum dolor sit ame consect etur pisicing elit sed do eiusmod tempor incididunt ut labore.</p>
                    <a href="https://pixydrops.com/halpes/index.html#" className="footer-widget__about-btn"><i className="fa fa-heart"></i>Donate</a>
                  </div>
                </div>
                <div className="col-xl-3 col-lg-6 col-md-6 wow fadeInUp" data-wow-delay="200ms">
                  <div className="footer-widget__column footer-widget__explore clearfix">
                    <h3 className="footer-widget__title">Explore</h3>
                    <ul className="footer-widget__explore-list list-unstyled">
                      <li><a href="https://pixydrops.com/halpes/index.html#">Donate</a></li>
                      <li><a href="https://pixydrops.com/halpes/index.html#">Campaigns</a></li>
                      <li><a href="https://pixydrops.com/halpes/index.html#">Fundraise</a></li>
                      <li><a href="https://pixydrops.com/halpes/index.html#">Volunteers</a></li>
                      <li><a href="https://pixydrops.com/halpes/index.html#">Sponsors</a></li>
                    </ul>
                    <ul className="footer-widget__explore-list footer-widget__explore-list-two list-unstyled">
                      <li><a href="https://pixydrops.com/halpes/index.html#">Fundraising</a></li>
                      <li><a href="https://pixydrops.com/halpes/index.html#">Contact</a></li>
                      <li><a href="https://pixydrops.com/halpes/index.html#">Help</a></li>
                      <li><a href="https://pixydrops.com/halpes/index.html#">Faqs</a></li>
                    </ul>
                  </div>
                </div>
                <div className="col-xl-3 col-lg-6 col-md-6 wow fadeInUp" data-wow-delay="300ms">
                  <div className="footer-widget__column footer-widget__contact">
                    <h3 className="footer-widget__title">Contact</h3>
                    <ul className="list-unstyled footer-widget__contact-list">
                      <li>
                        <div className="icon"><i className="icon-chat"></i></div>
                        <div className="text"><p><span>Call Anytime</span><a href="tel:92 666 888 0000">92 666 888 0000</a></p></div>
                      </li>
                      <li>
                        <div className="icon"><i className="icon-message"></i></div>
                        <div className="text"><p><span>Send Email</span><a href="mailto:needhelp@company.com">needhelp@company.com</a></p></div>
                      </li>
                      <li>
                        <div className="icon"><i className="icon-address"></i></div>
                        <div className="text"><p><span>Visit Office</span>80 broklyn golden street</p></div>
                      </li>
                    </ul>
                  </div>
                </div>
                <div className="col-xl-3 col-lg-6 col-md-6 wow fadeInUp" data-wow-delay="400ms">
                  <div className="footer-widget__column footer-widget__newsletter">
                    <h3 className="footer-widget__title">Newsletter</h3>
                    <p className="footer-widget__newsletter-text">Lorem ipsum dolor sit ame consect etur pisicing elit sed do.</p>
                    <form className="footer-widget__newsletter-form">
                      <input type="email" placeholder="Email address" name="email" />
                      <button type="submit" className="footer-widget__newsletter-btn"><i className="fas fa-arrow-circle-right"></i>Send</button>
                    </form>
                  </div>
                </div>
              </div>
            </div>
            <div className="site-footer__bottom">
              <div className="row">
                <div className="col-xl-12">
                  <div className="site-footer__bottom-inner">
                    <div className="site-footer__bottom-logo-social">
                      <div className="site-footer__bottom-logo">
                        <a href="https://pixydrops.com/halpes/index.html">
                          <img src="./Home One __ Halpes __ HTML Template For Donation Services_files/footer-logo.jpg" alt="" />
                        </a>
                      </div>
                      <div className="site-footer__bottom-social">
                        <a href="https://pixydrops.com/halpes/index.html#"><i className="fab fa-twitter"></i></a>
                        <a href="https://pixydrops.com/halpes/index.html#"><i className="fab fa-facebook-square"></i></a>
                        <a href="https://pixydrops.com/halpes/index.html#"><i className="fab fa-dribbble"></i></a>
                        <a href="https://pixydrops.com/halpes/index.html#"><i className="fab fa-instagram"></i></a>
                      </div>
                    </div>
                    <div className="site-footer__bottom-copy-right">
                      <p>© Copyright 2021 by <a href="https://pixydrops.com/halpes/index.html#">Layerdrops.com</a></p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </footer>

      </div>
      {/* /.page-wrapper */}

      {/* MOBILE NAV */}
      <div className="mobile-nav__wrapper">
        <div className="mobile-nav__overlay mobile-nav__toggler"></div>
        <div className="mobile-nav__content">
          <span className="mobile-nav__close mobile-nav__toggler"><i className="fa fa-times"></i></span>
          <div className="logo-box">
            <a href="https://pixydrops.com/halpes/index.html" aria-label="logo image">
              <img src="./Home One __ Halpes __ HTML Template For Donation Services_files/logo-1.png" width="155" alt="" />
            </a>
          </div>
          <div className="mobile-nav__container">
            <ul className="main-menu__list">
              <li className="dropdown current">
                <a href="https://pixydrops.com/halpes/index.html">Home<button aria-label="dropdown toggler"><i className="fa fa-angle-down"></i></button></a>
                <ul>
                  <li className="current"><a href="https://pixydrops.com/halpes/index.html">Home One</a></li>
                  <li><a href="https://pixydrops.com/halpes/index2.html">Home Two</a></li>
                  <li><a href="https://pixydrops.com/halpes/index3.html">Home Three</a></li>
                  <li className="dropdown">
                    <a href="https://pixydrops.com/halpes/index.html#">Header Styles<button aria-label="dropdown toggler"><i className="fa fa-angle-down"></i></button></a>
                    <ul>
                      <li className="current"><a href="https://pixydrops.com/halpes/index.html">Header One</a></li>
                      <li className="current"><a href="https://pixydrops.com/halpes/index.html">Header Two</a></li>
                      <li className="current"><a href="https://pixydrops.com/halpes/index.html">Header Three</a></li>
                    </ul>
                  </li>
                </ul>
              </li>
              <li className="dropdown">
                <a href="https://pixydrops.com/halpes/index.html#">Pages<button aria-label="dropdown toggler"><i className="fa fa-angle-down"></i></button></a>
                <ul>
                  <li><a href="https://pixydrops.com/halpes/about.html">About</a></li>
                  <li><a href="https://pixydrops.com/halpes/volunteers.html">Volunteers</a></li>
                  <li><a href="https://pixydrops.com/halpes/gallery.html">Gallery</a></li>
                  <li><a href="https://pixydrops.com/halpes/become-volunteer.html">Become a Volunteer</a></li>
                </ul>
              </li>
              <li className="dropdown">
                <a href="https://pixydrops.com/halpes/index.html#">Donations<button aria-label="dropdown toggler"><i className="fa fa-angle-down"></i></button></a>
                <ul>
                  <li><a href="https://pixydrops.com/halpes/causes.html">Causes</a></li>
                  <li><a href="https://pixydrops.com/halpes/causes-details.html">Causes Details</a></li>
                </ul>
              </li>
              <li className="dropdown">
                <a href="https://pixydrops.com/halpes/index.html#">Events<button aria-label="dropdown toggler"><i className="fa fa-angle-down"></i></button></a>
                <ul>
                  <li><a href="https://pixydrops.com/halpes/events.html">Events</a></li>
                  <li><a href="https://pixydrops.com/halpes/event-details.html">Event Details</a></li>
                </ul>
              </li>
              <li className="dropdown">
                <a href="https://pixydrops.com/halpes/index.html#">News<button aria-label="dropdown toggler"><i className="fa fa-angle-down"></i></button></a>
                <ul>
                  <li><a href="https://pixydrops.com/halpes/news.html">News</a></li>
                  <li><a href="https://pixydrops.com/halpes/news-details.html">News Details</a></li>
                </ul>
              </li>
              <li><a href="https://pixydrops.com/halpes/contact.html">Contact</a></li>
            </ul>
          </div>
          <ul className="mobile-nav__contact list-unstyled">
            <li><i className="fa fa-envelope"></i><a href="mailto:needhelp@halpes.com">needhelp@halpes.com</a></li>
            <li><i className="fa fa-phone-alt"></i><a href="tel:666-888-0000">666 888 0000</a></li>
          </ul>
          <div className="mobile-nav__top">
            <div className="mobile-nav__social">
              <a href="https://pixydrops.com/halpes/index.html#" className="fab fa-twitter"></a>
              <a href="https://pixydrops.com/halpes/index.html#" className="fab fa-facebook-square"></a>
              <a href="https://pixydrops.com/halpes/index.html#" className="fab fa-pinterest-p"></a>
              <a href="https://pixydrops.com/halpes/index.html#" className="fab fa-instagram"></a>
            </div>
          </div>
        </div>
      </div>

      {/* SEARCH POPUP */}
      <div className="search-popup">
        <div className="search-popup__overlay search-toggler"></div>
        <div className="search-popup__content">
          <form action="https://pixydrops.com/halpes/index.html#">
            <label htmlFor="search" className="sr-only">search here</label>
            <input type="text" id="search" placeholder="Search Here..." />
            <button type="submit" aria-label="search submit" className="thm-btn">
              <i className="icon-magnifying-glass"></i>
            </button>
          </form>
        </div>
      </div>

      <a href="https://pixydrops.com/halpes/index.html#" data-target="html" className="scroll-to-target scroll-to-top" style={{ display: 'inline' }}>
        <i className="fa fa-angle-up"></i>
      </a>
    </div>
  )
}