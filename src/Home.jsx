import React, { useLayoutEffect, useState } from "react";
import { useEffect } from "react";
// import useScroll from "./Scroller";
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Header from "./Header";
import Logo from "./Logo";
import useScroll from "./Scroller";
import { ScrollSmoother } from "gsap/ScrollSmoother";
export default function Home() {
  const [fbtn, setFbtn] = useState(true)
  const [show, setShow] = useState([false, false, false, false, false]);



  const Collection = [
    {
      id: 1,
      img1: "https://res.cloudinary.com/dzvavsp8y/image/upload/v1777779126/m4_izix9n.avif",
      img2: "https://res.cloudinary.com/dzvavsp8y/image/upload/v1777779125/m3_leqlhn.avif"
    },
    {
      id: 2,
      img1: "https://res.cloudinary.com/dzvavsp8y/image/upload/v1777779125/m2_urv9yl.avif",
      img2: "https://res.cloudinary.com/dzvavsp8y/image/upload/v1777779125/m1_hmcei8.avif"
    },
    {
      id: 3,
      img1: "https://res.cloudinary.com/dzvavsp8y/image/upload/v1777779125/mm6_fz5fsz.avif",
      img2: "https://res.cloudinary.com/dzvavsp8y/image/upload/v1777779126/m5_oy6poy.avif"
    }

  ]
  const rows = [
    { id: 1 },
    { id: 2 },
    { id: 3 }
  ];
  // const Showbtn = () => {
  //   const ele = document.getElementsByClassName("show")
  //   ele.style.visibility = show;
  // }
  const Showbtn = (index) => {
    setShow(prev => prev.map((s, i) => i === index ? !s : s))
  }
  const scrollY = useScroll();
  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger, ScrollSmoother);

    const smoother = ScrollSmoother.create({
      wrapper: "#smooth-wrapper",
      content: "#smooth-content",
      smooth: 1.5,     // 👈 smoothness
      effects: true,

    });
    ScrollTrigger.refresh();

    gsap.to(".header_part", {
      scrollTrigger: {
        trigger: ".header_part",
        start: "top top",
        end: "+=2000%",
        pin: true,
        scrub: 1.2,
        anticipatePin: 1,   // 👈 smoother pin start
        pinSpacing: false   // 👈 KEY LINE
      }
    });

    gsap.to(".four", {
      scrollTrigger: {
        trigger: ".four",
        start: "top top",
        end: "+=300%",
        pin: true,
        scrub: 1.2,
        anticipatePin: 1,   // 👈 smoother pin start
        pinSpacing: false   // 👈 KEY LINE
      }
    });
    gsap.to(".five", {
      scrollTrigger: {
        trigger: ".five",
        start: "top top",
        end: "+=300%",
        pin: true,
        scrub: 1.2,
        anticipatePin: 1,   // 👈 smoother pin start
        pinSpacing: false   // 👈 KEY LINE
      }
    });
    gsap.to(".six", {
      scrollTrigger: {
        trigger: ".six",
        start: "top top",
        end: "+=300%",
        pin: true,
        scrub: 1.2,
        anticipatePin: 1,   // 👈 smoother pin start
        pinSpacing: false   // 👈 KEY LINE
      }
    });
    // set initial state BEFORE paint
    gsap.set(".link1 ul li", {
      opacity: 0,
      y: -40,
      filter: "blur(8px)"
    });

    // animation
    gsap.to(".link1 ul li", {
      y: 0,
      opacity: 1,
      filter: "blur(0px)",
      duration: 0.8,
      ease: "power3.out",
      stagger: 0.12,
      scrollTrigger: {
        trigger: ".link1",
        start: "top 80%",
      }
    });

    // background animation
    gsap.to(".first", {
      z: -700,
      rotateX: 0,
      scale: 0.7,
      ease: "none",
      scrollTrigger: {
        trigger: ".first",
        start: "top top",
        end: "bottom top",
        scrub: 2,
      }
    });
    gsap.to(".second", {
      scrollTrigger: {
        trigger: ".second",
        start: "top top",
        end: "+=500%",
        pin: true,
        scrub: 1.2,
        anticipatePin: 1,   // 👈 smoother pin start
        pinSpacing: false   // 👈 KEY LINE
      }
    });

    gsap.to(".overlay_content1 h1", {
      y: 40,
      opacity: 1,
      duration: 1,
      ease: "power3.out",
      scrollTrigger: {
        trigger: ".overlay_content1",
        start: "top 80%",
      }
    })
    gsap.to(".overlay_content2 h1", {
      y: 40,
      opacity: 1,
      duration: 1,
      ease: "power3.out",
      scrollTrigger: {
        trigger: ".overlay_content2",
        start: "top 80%",
      }
    })



    gsap.utils.toArray(".magic_pipe_container").forEach((container) => {

      const left = container.querySelector(".left_img");
      const right = container.querySelector(".right_img");

      gsap.to(left, {
        x: -300,
        scale: 0.9,
        ease: "none",
        duration: 2,
        scrollTrigger: {
          trigger: container,        // 👈 key change
          start: "top 80%",
          end: "bottom top",
          scrub: true
        }
      });

      gsap.to(right, {
        x: 400,
        ease: "none",
        duration: 2,
        scrollTrigger: {
          trigger: container,        // 👈 same container trigger
          start: "top 80%",
          end: "bottom top",
          scrub: true
        }
      });
      gsap.to("four", {
        z: -700,
        rotateX: 0,
        scale: 0.7,
        ease: "none",
        scrollTrigger: {
          trigger: ".four",
          start: "top top",
          end: "bottom top",
          scrub: 2,
        }
      })



    });
    return () => {
      smoother.kill();
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);
  useEffect(() => {
    const anyOpen = show.some(s => s);
    gsap.to(".cafe-pic", { y: anyOpen ? 100 : 0, duration: 0.5, ease: "power2.out" });
  }, [show]);
  return (
    <>
      <div id="smooth-wrapper">
        <div id="smooth-content">

          <div className="header_part">
            <Header />
            <div className="logo"> <Logo scrollY={scrollY} /></div>



          </div>

          <section className="first">


            {/* background elements */}
            <div className="plus_container">
              <div className="left">
                {[...Array(4)].map((_, i) => (
                  <div className="plus" key={i}>
                    <img src="https://res.cloudinary.com/dzvavsp8y/image/upload/v1777604292/plus_qtpnbt.svg" />
                  </div>
                ))}
              </div>

              <div className="right">
                {[...Array(4)].map((_, i) => (
                  <div className="plus" key={i}>
                    <img src="https://res.cloudinary.com/dzvavsp8y/image/upload/v1777604292/plus_qtpnbt.svg" />
                  </div>
                ))}
              </div>
            </div>

            <div className="overlay_content1">
              <h1>
                One subscription
                <br />
                unlimited design iteration.
              </h1>
            </div>

            <div className="overlay_content2">
              <h1>
                The Creative
                <br />
                Agency—
              </h1>
            </div>
            <div className="overlay_content3">
              <h2>
                <img src="https://res.cloudinary.com/dzvavsp8y/image/upload/v1777603711/circle_axnnpu.svg" alt="circle" />
                Freedom beyond the traditional
                <br />
                project scope
              </h2>
            </div>

          </section>
          <section className="second">
            <video
              src="https://res.cloudinary.com/dzvavsp8y/video/upload/v1777738241/videobg_d5qysb.mp4"
              autoPlay
              loop
              muted
              playsInline
              className="bg-video"
            />

            <div className="overlap_content_video">
              <h1>Design that  captivates today & inspires tomorrow</h1>
            </div>

          </section>


          <section className="third">


            {
              Collection.map(item => (
                <div className="magic_pipe_container" key={item.id}>

                  <div className="col1">
                    <div className="left_pic">

                      <img src={item.img1} alt="img1" className="left_img" />



                    </div>
                    <div className="right_pic">
                      <img src={item.img2} alt="img2" className="right_img" />
                    </div>
                  </div>

                </div>
              ))
            }

          </section>
          <section className="four">
            <div className="container_mat">


              <div className="overlap_contents">
                <h1>
                  Boreal VR Headset
                </h1>
                <h2>VR Headset Product Design</h2>
              </div>
              <div className="dot_line"></div>
              <div className="mini">
                <h3>
                  Nordivision
                </h3>
              </div>
            </div>
          </section>
          <section className="five">
            <video src="https://res.cloudinary.com/dzvavsp8y/video/upload/v1777866280/ve_p8x0ao.mp4"
              className="bg_video"
              autoPlay
              loop
              muted
              playsInline
            />
            <div className="container_mat1">


              <div className="overlap_contents1">
                <h1>
                  Velocity  Motors
                </h1>
                <h2>Automative Website  Revamp</h2>
              </div>
              <div className="dot_line"></div>
              <div className="mini">
                <h3>
                  Velocity Motor Group
                </h3>
              </div>
            </div>
          </section>
          <section className="six">
            <div className="container_mat">


              <div className="overlap_contents">
                <h1>
                  Stride Apex
                </h1>
                <h2>Digital Product Design</h2>
              </div>
              <div className="dot_line2"></div>
              <div className="mini">
                <h3>
                  Stride Athletics
                </h3>
              </div>
            </div>
          </section>

          <section className="Achivment">
            <div className="headling">
              <div className="head1">
                <img src="https://res.cloudinary.com/dzvavsp8y/image/upload/v1777603711/circle_axnnpu.svg" alt="point3" />
                <h1>Our Achievements
                </h1>
              </div>
              <div className="head2">   <h2>metrics & milestones</h2>
              </div>
            </div>
            <hr />
            <div className="overlap_content3">
              <h1>Behind every statistic pulses a human story</h1>
              <h2> Transforming industries, pixel by perfect pixel</h2>
            </div>

            <div className="poster_with_intro">
              <div className="col11">
                <button>watch reel</button>
              </div>
              <div className="col12">
                <div className="content">
                  <div className="point">
                    <img src="https://res.cloudinary.com/dzvavsp8y/image/upload/v1777603711/circle_axnnpu.svg" alt="point3" />
                    <p>
                      BEST INTIGRATED CAMPAIGN 2026
                    </p>

                  </div>
                  <div className="line22">
                    <h1>
                      Boreal VR Campaign
                    </h1>

                  </div>
                  <div className="line23">
                    <p>

                      Arpeggio is thrilled to announce our triumph at the Canned Lynx, winning the award for our dynamic campaign with the renowned VR brand, Boreal.
                    </p>
                  </div>
                </div>
                <div className="content2">
                  <div className="count1">
                    <p>
                      CUSTOMER ENGAGEMENT

                    </p>
                    <span>
                      35%
                    </span>

                  </div>
                  <div className="count1">
                    <p>
                      REVENUE GROWTH
                    </p>
                    <span>
                      24%
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* snapshoot */}
            <div className="snapshot">
              <div className="title">
                <p>
                  PERFORMANCE SNAPSHOT
                </p>
              </div>
              <div className="count4">
                <div className="count1 count12">
                  <p>
                    PROJECT COMPLETED
                  </p>
                  <span>
                    67
                  </span>
                </div>
                <div className="count1 count12">
                  <p>
                    CLIENTS SERVED WORLDWIDE
                  </p>
                  <span>
                    43+
                  </span>
                </div>
                <div className="count1 count12">
                  <p>
                    DESIGN AWARDS & RECOGNITIONS
                  </p>
                  <span>
                    12+
                  </span>
                </div>
                <div className="count1 count12">
                  <p>
                    CAMPAIGN LAUNCHED
                  </p>
                  <span>
                    16+
                  </span>
                </div>
                <div className="count1 count12">
                  <p>
                    COLOURS NOT USED IN 2026
                  </p>
                  <span>
                    4
                  </span>
                </div>

              </div>
            </div>
            <div className="loop_icon">
              <img className="banner_icon" src="https://res.cloudinary.com/dzvavsp8y/image/upload/v1778037782/12_st05rn.svg" alt="icon1" />
              <img className="banner_icon" src="https://res.cloudinary.com/dzvavsp8y/image/upload/v1778037782/16_ofkxfw.svg" alt="icon2" />
              <img className="banner_icon" src="https://res.cloudinary.com/dzvavsp8y/image/upload/v1778037894/1_fmddtc.svg" alt="icon3" />
              <img className="banner_icon" src="https://res.cloudinary.com/dzvavsp8y/image/upload/v1778037782/17_nrogjg.svg" alt="icon4" />
              <img className="banner_icon" src="https://res.cloudinary.com/dzvavsp8y/image/upload/v1778037782/14_fi1blt.svg" alt="icon5" />
            </div>
          </section>
          <section className="seven">
            <div className="what_we_cando">
              <h1>
                what we do
              </h1>
              <h2>
                Perfectly aligned creative and production expertise to increase digital impact.
              </h2>
            </div>
            <div className="services_container">


              <div className="row1">
                <div className="one_col">
                  <h1>
                    <span>
                      {"{01}"}
                    </span>
                    Branding -
                  </h1>
                </div>
                <div className="two_col">
                  <p>
                    From strategy to execution, we create authentic brand experiences that connect with your audience and foster lasting relationships
                  </p>
                </div>
                <div className="three_col">
                  <ul>
                    <li>Brand Strategy</li>
                    <li>Brand identity</li>
                    <li>Visual indentity</li>
                    <li>Style Foundation</li>
                    <li>Art  Direction</li>
                    <li>Brand Guidlines</li>
                  </ul>
                </div>
              </div>

              <div className="row1">
                <div className="one_col">
                  <h1>
                    <span>
                      {"{02}"}
                    </span>
                    Digital -
                  </h1>
                </div>
                <div className="two_col">
                  <p>
                    We combine strategic thinking with creative design to deliver digital solutions that enhance user experience and drive engagement.
                  </p>
                </div>
                <div className="three_col">
                  <ul>
                    <li>Digital Strategy</li>
                    <li>UX Design</li>
                    <li>Concept Desgin</li>
                    <li>Website & Mobile Design</li>
                    <li>User Testing</li>
                    <li>Motion Design</li>
                  </ul>
                </div>
              </div>

              <div className="row1">
                <div className="one_col">
                  <h1>
                    <span>
                      {"{03}"}
                    </span>
                    Devolopment -
                  </h1>
                </div>
                <div className="two_col">
                  <p>
                    Using cutting-edge technology, we build robust and scalable solutions that bring your digital vision to reality.
                  </p>
                </div>
                <div className="three_col">
                  <ul>
                    <li>Full Stack Development</li>
                    <li>Framer Development</li>
                    <li>Website Development </li>
                    <li>CMS Integration</li>
                    <li> SEO Optimization</li>
                    <li>UI/UX Check</li>
                  </ul>
                </div>
              </div>




            </div>
          </section>

          <section className="eight">
            <div className="headling">
              <div className="head1">
                <img src="https://res.cloudinary.com/dzvavsp8y/image/upload/v1777603711/circle_axnnpu.svg" alt="point3" />
                <h1>Why Choose Us
                </h1>
              </div>
              <div className="head2">   <h2>benefits</h2>
              </div>
            </div>
            <hr />
            <div className="overlap_content3">
              <h1>Partnership, Not Just Projects</h1>
              <h2> Skip the hiring maze - get an entire creative powerhouse at your fingertips</h2>
            </div>

            {
              fbtn ? (



                <div className="three_col_part2">
                  <div className="coll1">
                    <img src="https://res.cloudinary.com/dzvavsp8y/image/upload/v1778209625/Screenshot_2026-05-08_083538_umqvyy.png" alt="col1" />
                  </div>
                  <div className="coll1 sec_col">
                    <button onClick={() => setFbtn(false)}>click</button>
                    <h1>
                      Simple pricing, powerful features, no hidden fees
                    </h1>
                    <h2>$5,499
                      <span>/month</span></h2>
                    <h3>
                      Schedule a brief call if you need further clarification.
                    </h3>
                  </div>
                  <div className="coll1">
                    <img src="https://res.cloudinary.com/dzvavsp8y/image/upload/v1778209196/zzz_izkzhh.png" alt="pic09" />
                  </div>
                </div>

              ) : (
                <div className="three_col_part2">
                  <div className="coll1  img_sec">
                    <img src="https://res.cloudinary.com/dzvavsp8y/image/upload/v1778208320/AvA1cgyFsNBzB5fQS5lTHrLbWrc_ooccha.avif" alt="col1" />
                  </div>
                  <div className="coll1 sec_col">
                    <button onClick={() => setFbtn(true)}>
                      {fbtn ? "Core plan" : "Pro Plan"}</button>
                    <h1>
                      Simple pricing, powerful features, no hidden fees
                    </h1>
                    <h2>$9,800
                      <span>/month</span></h2>
                    <h3>
                      Schedule a brief call if you need further clarification.
                    </h3>
                  </div>
                  <div className="coll1">
                    <img src="https://res.cloudinary.com/dzvavsp8y/image/upload/v1778209196/zzz_izkzhh.png" alt="pic09" />
                  </div>
                </div>


              )
            }


          </section>
          <section className="nine">
            <div className="headling">
              <div className="head1">
                <img src="https://res.cloudinary.com/dzvavsp8y/image/upload/v1777603711/circle_axnnpu.svg" alt="point3" />
                <h1>Popular  Queries
                </h1>
              </div>
              <div className="head2">   
                <h2>faq</h2>
              </div>
            </div>
            <hr />
            <div className="overlap_content3">
              <h1>Quick and clear answers to your key questions</h1>
              <h2> Get the clarity you need about our design process and services</h2>
            </div>

            <div className="list_container">
              <div className="list_col">
                <div className="list_sec">
                  <div className="flex">                    
                    <h1>
                    What can i expect within 48 hours
                  </h1>


                    <div className=" link_hover ">
                      <button onClick={() => Showbtn(0)}>
                        <div className="line"></div>
                        <div className="line"></div>
                      </button>


                    </div>

                  </div>
                  {
                    show[0] && (

                      <h2 className="show">
                        You'll receive an initial mockup or design draft, giving you a first look at our creative direction for your project.
                      </h2>
                    )}
                </div>
                <div className="list_sec">
                  <div className="flex">                     <h1>
                 How does the subscription model work?
                  </h1>


                    <div className=" link_hover ">
                      <button onClick={() => Showbtn(1)}>
                        <div className="line"></div>
                        <div className="line"></div>
                      </button>


                    </div>

                  </div>
                  {
                    show[1] && (

                      <h2 className="show">
                        You'll receive an initial mockup or design draft, giving you a first look at our creative direction for your project.
                      </h2>
                    )}
                </div>
                <div className="list_sec">
                  <div className="flex">
                    <h1>
                    Can I pause my subscription if needed?
                    </h1>


                    <div className=" link_hover ">
                      <button onClick={() => Showbtn(2)}>
                        <div className="line"></div>
                        <div className="line"></div>
                      </button>


                    </div>

                  </div>
                  {
                    show[2] && (

                      <h2 className="show">
                        You'll receive an initial mockup or design draft, giving you a first look at our creative direction for your project.
                      </h2>
                    )}
                </div>
                <div className="list_sec">
                  <div className="flex">                     <h1>
                  Who will I be working with on my projects?
                  </h1>


                    <div className=" link_hover ">
                      <button onClick={() => Showbtn(3)}>
                        <div className="line"></div>
                        <div className="line"></div>
                      </button>


                    </div>

                  </div>
                  {
                    show[3] && (

                      <h2 className="show">
                        You'll receive an initial mockup or design draft, giving you a first look at our creative direction for your project.
                      </h2>
                    )}
                </div>
                <div className="list_sec">
                  <div className="flex">                     <h1>
                    How do I get started with Arpeggio?
                  </h1>


                    <div className=" link_hover ">
                      <button onClick={() => Showbtn(4)}>
                        <div className="line"></div>
                        <div className="line"></div>
                      </button>


                    </div>

                  </div>
                  {
                    show[4] && (

                      <h2 className="show">
                        You'll receive an initial mockup or design draft, giving you a first look at our creative direction for your project.
                      </h2>
                    )}
                </div>


              </div>

              <div className="cafe-pic">
                <img src="https://res.cloudinary.com/dzvavsp8y/image/upload/v1778300136/ijL9Q3PG9g3R6PTARFjsLesDBU_ah01oh.avif" alt="cafe1" />
                    <h2>
                      Still looking for answers or need a good chat?
                    </h2>
                    <p>
                      Our team will guide you through our design process, project specifications and cost estimate
                    </p>
                </div>
            </div>
          </section>

        </div>
      </div>


    </>
  )
}
