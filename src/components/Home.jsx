import React from "react";
const Home = () => {
  return (
    <div className="min-h-screen bg-white scroll-auto">
      <div className="relative w-full h-100 md:h-100 lg:h-100">
        <img
          src="https://www.appletechsoft.com/wp-content/uploads/2020/06/Hospital-Management-System.jpg"
          alt="Hospital Header"
          className="w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-black/45" />

        <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center text-white ">
          <h1 className="text-3xl font-bold md:text-4xl lg:text-5xl text-left">
            <span className="text-white">Your Health is Our</span>{" "}
            <span className="text-blue-400">First Priority</span>
          </h1>
          <p className="mt-2 text-base md:text-lg">
            Experience world-class medical care with our team of expert doctors
            and state-of-the-art facilities. We are committed to your wellness
            24/7.
          </p>
          <div>
            <button className="bg-blue-600 text-white px-4 py-2 rounded-full font-semibold hover:bg-white hover:text-blue-700 transition duration-300 text-lg mt-4 ">
              Book an Appointment
            </button>
            <button className="bg-white text-black px-4 py-2 rounded-full font-semibold hover:text-blue-700 transition duration-300 text-lg mt-4 ">
              Learn More
            </button>
          </div>
        </div>
        <div className=" flex px-6 text-center text-black mt-10 w-full justify-around font-size-lg">
          <div h-5 w-full bg-gray-200 rounded-lg p-4 m-2>
            <h1 className="text-blue-700 font-bold text-3xl p-0.5">25+</h1>
            <p>Departments</p>
          </div>

          <div>
            <h1 className="text-blue-700 font-bold text-3xl p-0.5">150+</h1>
            <p>Expert Doctors</p>
          </div>

          <div>
            <h1 className="text-blue-700 font-bold text-3xl p-0.5">10k</h1>
            <p>Happy Patients</p>
          </div>

          <div>
            <h1 className="text-blue-700 font-bold text-3xl p-0.5">24/7</h1>
            <p>Emergency</p>
          </div>
        </div>

        <div className=" items-baseline px-6 mt-6 bg-gray-100 ">
          <h1 className="item-center flex-row text-center text-3xl font-bold md:text-5xl lg:text-3xl p-10 ">
            {" "}
            Our Specialized Services
          </h1>
          <p className=" items-center flex-row  text-center mt-2 text-base md:text-lg text-gray-500">
            We provide a wide range of medical services designed to meet all
            your healthcare needs through advanced technology and expert care.
          </p>

          <div className="container mx-auto w-full mt-6 px-6 flex flex-wrap justify-center gap-6">
            <div className="flex flex-wrap justify-center gap-6 mt-6">
              <div className="w-full md:w-1/3 lg:w-1/4 bg-white shadow-lg rounded-lg p-6">
                <div className="h-10 w-10 bg-sky-50  text-2xl text-center  text-blue-700">
                  🩵
                </div>
                <h2 className="text-xl font-bold mb-4">Cardiology</h2>
                <p>
                  Comprehensive heart care with advanced diagnostics and
                  treatments.
                </p>
              </div>

              <div className="w-full md:w-1/3 lg:w-1/4 bg-white shadow-lg rounded-lg p-6">
                <div className="h-10 w-10 bg-sky-50  text-2xl text-center  text-blue-700">
                  🧠
                </div>
                <h2 className="text-xl font-bold mb-4">Neurology</h2>
                <p>
                  Expert care for neurological disorders with cutting-edge
                  technology.
                </p>
              </div>

              <div className="w-full md:w-1/3 lg:w-1/4 bg-white shadow-lg rounded-lg p-6">
                <div className="h-10 w-10 bg-sky-50  text-2xl text-center  text-blue-700">
                  🦴
                </div>
                <h2 className="text-xl font-bold mb-4">Orthopedics</h2>
                <p>
                  Advanced treatments for bone and joint health, including
                  surgery and rehabilitation.
                </p>
              </div>

              <div className="w-full md:w-1/3 lg:w-1/4 bg-white shadow-lg rounded-lg p-6">
                <div className="h-10 w-10 bg-sky-50  text-2xl text-center  text-blue-700">
                  🚨
                </div>
                <h2 className="text-xl font-bold mb-4">Emergency</h2>
                <p>
                  Immediate medical assistance available round the clock for
                  critical conditions.
                </p>
              </div>

              <div className="w-full md:w-1/3 lg:w-1/4 bg-white shadow-lg rounded-lg p-6">
                <div className="h-10 w-10 bg-sky-50  text-2xl text-center  text-blue-700">
                  👼
                </div>
                <h2 className="text-xl font-bold mb-4">Pediatrics</h2>
                <p>
                  Comprehensive care for infants, children, and adolescents with
                  a child-friendly approach.
                </p>
              </div>

              <div className="w-full md:w-1/3 lg:w-1/4 bg-white shadow-lg rounded-lg p-6">
                <div className="h-10 w-10 bg-sky-50  text-2xl text-center  text-blue-700">
                  🩻
                </div>
                <h2 className="text-xl font-bold mb-4">Diagnostic Imaging</h2>
                <p>
                  Advanced MRI, CT, and Ultrasound services for accurate medical
                  diagnosis.
                </p>
              </div>

              <div className="w-full flex flex-col md:flex-row mt-12 gap-10 items-center justify-between">
                
                <div className="w-full md:w-1/2 p-5 text-left">
                  <h2 className="font-bold text-4xl md:text-5xl leading-tight mb-4">
                    <span className="text-gray-900">Why Patients Choose</span>{" "}
                    <span className="text-blue-500">HealthCare</span>
                  </h2>
                  <p className="text-gray-500 mt-3 text-lg mb-8">
                    We combine decades of medical expertise with a compassionate
                    approach, ensuring every patient receives the individual
                    attention they deserve.
                  </p>
                  
                  <div className="mt-5 flex flex-col gap-6">
                    <div className="flex gap-4">
                      <div className="bg-blue-500 text-white rounded-full w-6 h-6 flex items-center justify-center shrink-0 mt-1">✓</div>
                      <div>
                        <h3 className="font-bold text-lg text-gray-800">World-Class Specialists</h3>
                        <p className="text-gray-500 text-sm mt-1">Our doctors are board-certified and leaders in their respective fields.</p>
                      </div>
                    </div>

                    <div className="flex gap-4">
                      <div className="bg-blue-500 text-white rounded-full w-6 h-6 flex items-center justify-center shrink-0 mt-1">✓</div>
                      <div>
                        <h3 className="font-bold text-lg text-gray-800">State-of-the-Art Tech</h3>
                        <p className="text-gray-500 text-sm mt-1">We invest in the latest medical technology for better precision and outcomes.</p>
                      </div>
                    </div>

                    <div className="flex gap-4">
                      <div className="bg-blue-500 text-white rounded-full w-6 h-6 flex items-center justify-center shrink-0 mt-1">✓</div>
                      <div>
                        <h3 className="font-bold text-lg text-gray-800">Patient-First Philosophy</h3>
                        <p className="text-gray-500 text-sm mt-1">Personalized treatment plans and a focus on your comfort and recovery.</p>
                      </div>
                    </div>
                  </div>
                </div>

               
                <div className="w-full md:w-1/2 flex gap-4 p-5 h-[500px]">
                 
                  <div className="flex flex-col gap-4 w-1/2 translate-y-8">
                    <img 
                      src="https://images.unsplash.com/photo-1582719471384-894fbb16e074?w=500&auto=format&fit=crop" 
                      alt="Microscope" 
                      className="rounded-xl w-full h-1/2 object-cover shadow-lg"
                    />
                    <img 
                      src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=500&auto=format&fit=crop" 
                      alt="Operating Room" 
                      className="rounded-xl w-full h-1/2 object-cover shadow-lg"
                    />
                  </div>
                  
                  
                  <div className="flex flex-col gap-4 w-1/2 -translate-y-8">
                    <img 
                      src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=500&auto=format&fit=crop" 
                      alt="Doctor Consulting" 
                      className="rounded-xl w-full h-[60%] object-cover shadow-lg"
                    />
                    <img 
                      src="https://images.unsplash.com/photo-1505751172876-fa1923c5c528?w=500&auto=format&fit=crop" 
                      alt="Stethoscope" 
                      className="rounded-xl w-full h-[40%] object-cover shadow-lg"
                    />
                  </div>
                </div>
              </div>
             
            </div>
          </div>
        </div>

       
        <div className="bg-gray-50 py-16 px-6">
          <div className="container mx-auto">
            <div className="flex justify-between items-end mb-10">
              <div>
                <h2 className="text-4xl font-bold text-gray-900">Latest Health News</h2>
                <p className="text-gray-500 mt-2">Stay informed about the latest medical breakthroughs and health tips.</p>
              </div>
              <button className="text-blue-600 font-medium hover:text-blue-800 flex items-center gap-1">
                View all articles <span className="text-xl">→</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
             
              <div>
                <img 
                  src="https://images.unsplash.com/photo-1542838132-92c53300491e?w=500&auto=format&fit=crop" 
                  alt="Healthy Diet" 
                  className="w-full h-56 object-cover rounded-xl mb-4"
                />
                <h4 className="text-blue-600 font-bold text-xs uppercase tracking-wider mb-2">NUTRITION</h4>
                <h3 className="text-xl font-bold text-gray-900 mb-3">10 Tips for Maintaining a Heart-Healthy Diet</h3>
                <p className="text-gray-500 text-sm mb-4">Learn about the best foods to keep your cardiovascular system in peak condition and lower your risk of heart disease.</p>
                <p className="text-gray-400 text-xs">Oct 12, 2023 · 5 min read</p>
              </div>

             
              <div>
                <img 
                  src="https://www.istockphoto.com/photo/unrecognizable-head-nurse-doctor-surgeon-uses-digital-tablet-computer-health-care-gm1353357410-428478716?searchscope=image%2Cfilm%2Cvideo%2Caudio&ssuid=1678901234567" 
                  alt="Doctor with tablet" 
                  className="w-full h-56 object-cover rounded-xl mb-4"
                />
                <h4 className="text-blue-600 font-bold text-xs uppercase tracking-wider mb-2">TECHNOLOGY</h4>
                <h3 className="text-xl font-bold text-gray-900 mb-3">How AI is Revolutionizing Modern Diagnostics</h3>
                <p className="text-gray-500 text-sm mb-4">Discover how we are implementing artificial intelligence to improve accuracy in cancer detection and radiology.</p>
                <p className="text-gray-400 text-xs">Oct 08, 2023 · 8 min read</p>
              </div>

             
              <div>
                <img 
                  src="https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=500&auto=format&fit=crop" 
                  alt="Meditation in nature" 
                  className="w-full h-56 object-cover rounded-xl mb-4"
                />
                <h4 className="text-blue-600 font-bold text-xs uppercase tracking-wider mb-2">WELLNESS</h4>
                <h3 className="text-xl font-bold text-gray-900 mb-3">The Importance of Mental Health in Recovery</h3>
                <p className="text-gray-500 text-sm mb-4">A holistic approach to healing that incorporates mental well-being alongside physical rehabilitation.</p>
                <p className="text-gray-400 text-xs">Oct 05, 2023 · 6 min read</p>
              </div>
            </div>
          </div>
        </div>


        <div className="container mx-auto px-6 py-12">
          <div className = "bg-linear-to-r from-blue-500 to-blue-600 rounded-2xl p-10 flex flex-col md:flex-row items-center justify-between shadow-xl">
            <div className="text-white md:w-2/3 mb-6 md:mb-0">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to prioritize your health?</h2>
              <p className="text-blue-100 text-lg">
                Schedule your visit today with one of our specialized doctors and take the first step towards a healthier you.
              </p>
            </div>
            <div className="flex gap-4 w-full md:w-auto">
              <button className="bg-white text-blue-600 px-6 py-3 rounded-lg font-bold hover:bg-blue-50 transition w-full md:w-auto">
                Book Appointment
              </button>
              <button className="bg-transparent border border-white text-white px-6 py-3 rounded-lg font-bold hover:bg-white/10 transition w-full md:w-auto">
                Contact Support
              </button>
            </div>
          </div>
        </div>

        {/* Footer Section */}
        <footer className="bg-[#0f172a] text-gray-300 py-16 px-6 mt-8">
          <div className="container mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            
            {/* Column 1: Brand & About */}
            <div className="flex flex-col gap-6">
              <div className="flex items-center gap-3">
                <div className="text-blue-500">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8">
                    <path fillRule="evenodd" d="M7.5 5.25a3 3 0 013-3h3a3 3 0 013 3v.252a9.75 9.75 0 015.225 2.502.75.75 0 01-.19.988l-2.023 1.517a9.75 9.75 0 01-1.393-.974l1.32-2.18-.707-.468A8.258 8.258 0 0012 3H12a8.258 8.258 0 00-6.732 3.882l-.707.468 1.32 2.18a9.75 9.75 0 01-1.393.974L2.465 8.99a.75.75 0 01-.19-.988A9.75 9.75 0 017.5 5.502V5.25zm0 1.5v-.25a1.5 1.5 0 011.5-1.5h6a1.5 1.5 0 011.5 1.5v.25M3 13.5v7.5A1.5 1.5 0 004.5 22.5h15a1.5 1.5 0 001.5-1.5v-7.5" clipRule="evenodd" />
                    <path d="M11 13H9V15H11V17H13V15H15V13H13V11H11V13Z" />
                  </svg>
                </div>
                <h2 className="text-white text-2xl font-bold">HealthCare</h2>
              </div>
              <p className="text-sm text-gray-400 leading-relaxed pr-4">
                Providing world-class medical services since 1995. Our mission is to enhance the health and well-being of the communities we serve.
              </p>
              <div className="flex gap-4 mt-2">
                <button className="bg-slate-800 p-3 rounded-full hover:bg-slate-700 transition duration-300">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 text-gray-300">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 013 12c0-1.605.42-3.113 1.157-4.418" />
                  </svg>
                </button>
                <button className="bg-slate-800 p-3 rounded-full hover:bg-slate-700 transition duration-300">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 text-gray-300">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M7.217 10.907a2.25 2.25 0 100 2.186m0-2.186c.18.324.283.696.283 1.093s-.103.77-.283 1.093m0-2.186l9.566-5.314m-9.566 7.5l9.566 5.314m0 0a2.25 2.25 0 103.935 2.186 2.25 2.25 0 00-3.935-2.186zm0-12.814a2.25 2.25 0 103.933-2.185 2.25 2.25 0 00-3.933 2.185z" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Column 2: Quick Links */}
            <div>
              <h3 className="text-white text-lg font-bold mb-6">Quick Links</h3>
              <ul className="flex flex-col gap-4 text-sm text-gray-400">
                <li><a href="#" className="hover:text-blue-400 transition duration-300">Our Services</a></li>
                <li><a href="#" className="hover:text-blue-400 transition duration-300">Book Appointment</a></li>
                <li><a href="#" className="hover:text-blue-400 transition duration-300">Find a Doctor</a></li>
                <li><a href="#" className="hover:text-blue-400 transition duration-300">Health Packages</a></li>
              </ul>
            </div>

            {/* Column 3: Support */}
            <div>
              <h3 className="text-white text-lg font-bold mb-6">Support</h3>
              <ul className="flex flex-col gap-4 text-sm text-gray-400">
                <li><a href="#" className="hover:text-blue-400 transition duration-300">Patient Portal</a></li>
                <li><a href="#" className="hover:text-blue-400 transition duration-300">Help Center</a></li>
                <li><a href="#" className="hover:text-blue-400 transition duration-300">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-blue-400 transition duration-300">Terms of Use</a></li>
              </ul>
            </div>

            {/* Column 4: Contact Info */}
            <div>
              <h3 className="text-white text-lg font-bold mb-6">Contact Info</h3>
              <ul className="flex flex-col gap-5 text-sm text-gray-400">
                <li className="flex gap-4 items-start">
                  <div className="text-blue-500 mt-0.5">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                    </svg>
                  </div>
                  <span>123 Medical Avenue, Healthcare City,<br />ST 12345</span>
                </li>
                <li className="flex gap-4 items-center">
                  <div className="text-blue-500">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.518-.351-.966-.864-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-2.896-1.596-5.48-4.18-7.076-7.076l1.293-.97c.362-.271.527-.734.417-1.173L6.963 3.116a1.125 1.125 0 00-1.091-.864H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                    </svg>
                  </div>
                  <span>+1 (555) 123-4567</span>
                </li>
                <li className="flex gap-4 items-center">
                  <div className="text-blue-500">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.909A2.25 2.25 0 012.25 8.993V6.75m19.5 0l-7.5 4.615a2.25 2.25 0 01-2.36 0L3 6.75" />
                    </svg>
                  </div>
                  <span>contact@healthcarehospital.com</span>
                </li>
              </ul>
            </div>
          </div>
        </footer>

      </div>
    </div>
  );
};

export default Home;
