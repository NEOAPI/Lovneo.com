import React from 'react';
import Image from 'next/image';
import { ArrowLeft, ExternalLink, CheckCircle2, Code2 } from 'lucide-react';

const categoryData = {
  'ai-solutions': {
    title: 'Artificial Intelligence Solutions',
    subtitle: 'RAG Systems, Computer Vision, & LLM Integrations',
    projects: [
      {
        name: 'RAG Model',
        description: 'Introducing our advanced Retrieval-Augmented Generation (RAG) model, designed to enhance AI-driven solutions by combining retrieval-based and generative approaches. Our RAG model is a game-changer in AI applications, offering unparalleled efficiency and accuracy.',
        features: [
          'Knowledge Retrieval: Seamlessly integrates external knowledge sources for accurate and context-aware responses.',
          'Generative Capabilities: Produces coherent and contextually relevant outputs using state-of-the-art language models.',
          'Customizability: Tailored to specific domains for improved performance and user satisfaction.'
        ],
        technologies: ['Python', 'Flask', 'Docker', 'Gemini AI', 'FAISS'],
        link: 'http://example.com/rag-model',
        images: [
          '/images/projects/ai-solutions/RAG.jpg',
          '/images/projects/ai-solutions/rag_model_2.png',
          '/images/projects/ai-solutions/rag_model_3.png'
        ]
      },
      {
        name: 'Traffic Analysis Vehicle Counting System',
        description: 'We developed a Traffic Analysis Vehicle Counting System for an organization to monitor vehicle entry and exit counts. This system helps them adjust manpower and manage parking space efficiently based on real-time data.',
        features: [
          'Real-Time Vehicle Counting: Tracks vehicle entries and exits accurately.',
          'Manpower Adjustment: Provides insights to optimize workforce allocation.',
          'Parking Space Management: Helps in efficient utilization of parking spaces.'
        ],
        technologies: ['Python', 'YOLOv11', 'Docker', 'Labeling Images'],
        link: '',
        images: [
          '/images/projects/ai-solutions/vehicle_counting_system.png',
          '/images/projects/ai-solutions/vehicle_track_summary.png'
        ]
      }
    ]
  },
  'mobile-apps': {
    title: 'Mobile Application Ecosystems',
    subtitle: 'High-Fidelity Flutter Apps for iOS & Android',
    projects: [
      {
        name: 'Spentsor',
        description: 'Introducing Spentsor, an innovative application designed to help people track their daily expenses. With a user-friendly interface and a variety of features, Spentsor makes managing your finances easier than ever. Initial idea credits goes to VARMA. Spentsor is a game-changer in personal finance management, offering unparalleled efficiency and accuracy.',
        features: [
          'Daily and Monthly Tracker: Keep track of your expenses on a daily and monthly basis with detailed insights.',
          'Expense Categories: Categorize your spending to see where your money goes.',
          'Notifications: Get reminders and alerts to stay on top of your budget.',
          'User-Friendly Interface: Enjoy a seamless experience with an intuitive design.',
          'Cross-Platform: Available on both Android and iOS platforms.'
        ],
        technologies: ['FlutterFlow', 'Firebase', 'Google Cloud'],
        link: 'https://play.google.com/store/apps/details?id=com.flutterflow.spentsor',
        isMobile: true,
        images: [
          '/images/projects/spentsor/Spentsor_lovneo.jpg',
          '/images/projects/spentsor/Spentsor_lovneo.png',
          '/images/projects/spentsor/SPentsor1_lovneo.png',
          '/images/projects/spentsor/spentsor_icon.png'
        ]
      },
      {
        name: 'Rental Collect',
        description: 'Introducing RENTAL COLLECT, a user-friendly mobile application designed to streamline and simplify the management of hostel residents and their payment statuses. With this app, hostel owners can easily track and manage tenant details, monitor payment histories, and generate monthly summaries, all within a single, intuitive platform.',
        features: [
          'Resident Tracking: Effortlessly manage and track the details of hostel residents, including their stay duration and payment history.',
          'Payment Status Monitoring: Instantly check the payment status of each resident, helping owners keep up-to-date with dues and collections.',
          'Monthly Summaries: Generate comprehensive summaries of monthly payments, providing a clear overview of financial inflows.',
          'Historical Data: Access and review monthly payment histories to track trends and ensure accurate records over time.',
          'Integrated Calculator: Simplify rent calculations with an in-app calculator, allowing owners to manage rents and other fees with ease.'
        ],
        technologies: ['Flutter', 'Firebase', 'Mobile Architecture'],
        link: 'https://play.google.com/store/apps/details?id=rental.collect',
        isMobile: true,
        images: [
          '/images/projects/rental-collect/welcome_rental Collect.png',
          '/images/projects/rental-collect/Login_rental Collect.png',
          '/images/projects/rental-collect/HomePage.png',
          '/images/projects/rental-collect/details.png',
          '/images/projects/rental-collect/calculator.png'
        ]
      },
      {
        name: 'GymAxis (Coming Soon)',
        description: 'Gymaxis – Smart Gym Management Made Simple! Managing your gym has never been this easy! Gymaxis, powered by Lovneo, is a powerful yet simple gym management app designed to help gym owners, trainers, and managers stay organized, save time, and grow their business effortlessly.',
        features: [
          'Subscription Management: Track member start dates, expiry, and renewal reminders with ease.',
          'Member Records: Keep all user details and history in one place.',
          'Smart Notifications: Get automatic alerts for upcoming renewals and expired memberships.',
          'Analytics & Insights: Stay informed with summaries of active members, revenue, and trends.',
          'Simple & Clean UI: A smooth, flexible, and user-friendly interface built for all gym owners.',
          'Secure & Reliable: Your data is safe and backed by Lovneo\'s trusted technology.'
        ],
        technologies: ['Flutter', 'Firebase', 'Cloud Storage', 'Cross-Platform Development'],
        link: '',
        isMobile: true,
        images: [
          '/images/projects/gymaxis/Banner_fitflow.jpg',
          '/images/projects/gymaxis/FitFlow_splashscreen.png',
          '/images/projects/gymaxis/FitFlow_icon.png',
          '/images/projects/gymaxis/icondesigned.png'
        ]
      }
    ]
  },
  'local-business': {
    title: 'Digital Presence & Local Business',
    subtitle: 'Trusted by 100+ local businesses for high-conversion websites',
    projects: [
      {
        name: 'Dentia Clinic',
        description: 'A modern, professional landing page and booking system designed specifically for a dental clinic. Highlights services, showcases expert doctors, and provides a seamless appointment booking experience to maximize patient acquisition.',
        features: ['Professional Branding', 'Appointment Booking Integration', 'Service Showcase', 'Mobile Responsive'],
        technologies: ['HTML', 'CSS', 'JavaScript', 'Responsive Design'],
        link: 'https://reachlovneo.github.io/Dentia_clinic/',
        images: []
      },
      {
        name: 'IronX Studio',
        description: 'A high-energy, performance-focused website for a fitness and performance studio. Features dynamic class schedules, trainer profiles, and membership sign-ups to drive gym growth and engagement.',
        features: ['Dynamic Schedules', 'Membership Sign-ups', 'Trainer Profiles', 'High-Performance UI'],
        technologies: ['React', 'Tailwind', 'Vite'],
        link: 'https://snowy-grass-af82.reachlovneo.workers.dev/',
        images: []
      },
      {
        name: 'LOVnEo Restaurant',
        description: 'An elegant digital storefront for a premium restaurant. Features a beautifully crafted digital menu, table reservation system, and vivid culinary imagery to capture the essence of the dining experience.',
        features: ['Digital Menu', 'Table Reservations', 'Gallery Showcase', 'Location & Contact'],
        technologies: ['React', 'Framer Motion', 'Modern CSS'],
        link: 'https://muddy-art-22dc.reachlovneo.workers.dev/',
        images: []
      },
      {
        name: 'Woodform Studio',
        description: 'A sleek, premium portfolio and e-commerce front for a custom furniture studio. Emphasizes high-quality craftsmanship through stunning visuals and a minimalist, sophisticated aesthetic.',
        features: ['Product Catalog', 'Premium Aesthetics', 'Contact & Inquiry forms', 'Responsive Layout'],
        technologies: ['React', 'CSS', 'Web Animations'],
        link: 'https://solitary-shadow-c63f.apitestneo.workers.dev/',
        images: []
      },
      {
        name: 'The Buzz House Restaurant & Pub',
        description: 'A vibrant and engaging website for a popular local pub and restaurant in Bengaluru. Designed to capture the vibrant nightlife atmosphere with event highlights, menus, and direct booking features.',
        features: ['Event Highlights', 'Drink & Food Menus', 'Vibrant Design', 'Social Media Integration'],
        technologies: ['React', 'CSS', 'JavaScript'],
        link: 'https://purple-silence-51d5.reachlovneo.workers.dev/',
        images: []
      }
    ]
  },
  'web-platforms': {
    title: 'Web Platforms & Dashboards',
    subtitle: 'Scalable React Applications and Cloud Architectures',
    projects: [
      {
        name: 'React Inventory & POS System',
        description: 'A comprehensive, cloud-based Point of Sale (POS) and Inventory Management system built with React and Firebase. This production-ready application serves small to medium businesses with real-time inventory tracking, advanced sales processing, and comprehensive reporting capabilities. Achieved 83% cost reduction compared to traditional POS systems.',
        features: [
          'Real-time Inventory Management: Live stock tracking with low-stock alerts and automated reorder points.',
          'Advanced POS Interface: Touch-friendly product selection, multiple payment methods, receipt generation.',
          'Business Intelligence Dashboard: Sales analytics, profit margins, top-selling products with interactive charts.',
          'Multi-user Authentication: Role-based access control (Owner, Manager, Cashier) with Firebase security.',
          'Comprehensive Reporting: Daily/weekly/monthly reports with PDF and Excel export capabilities.',
          'Offline Capability: Continues working without internet with automatic sync when reconnected.'
        ],
        technologies: ['React 18+', 'Firebase', 'Material-UI (MUI)', 'Vite', 'React Context API'],
        link: '',
        images: [
          '/images/projects/web-projects/Inventory_1.png',
          '/images/projects/web-projects/Inventory_2.png',
          '/images/projects/web-projects/Inventory_3.png',
          '/images/projects/web-projects/Inventory_4.png',
          '/images/projects/web-projects/Inventory_5.png',
          '/images/projects/web-projects/Inventory_6.png',
          '/images/projects/web-projects/Inventory_7.png'
        ]
      },
      {
        name: 'Student Portal',
        description: 'A comprehensive student portal system designed to streamline educational processes with modern web technologies and Firebase integration. This production-ready application offers a clean, organized structure with enhanced user experience.',
        features: [
          'Authentication System: Secure login and registration functionality with Firebase Authentication.',
          'Student Dashboard: Interactive interface for students to access and manage their information.',
          'Admin Dashboard: Comprehensive admin panel for managing student data and system operations.',
          'Real-time Database: Firebase Firestore integration for instant data synchronization.',
          'Responsive Design: Modern UI that works seamlessly across all devices.'
        ],
        technologies: ['HTML', 'JavaScript', 'Firebase', 'Real-time Database'],
        link: 'https://lovneo-portfolio.web.app',
        images: [
          '/images/projects/web-projects/student_portal1.png',
          '/images/projects/web-projects/student_portal2.png',
          '/images/projects/web-projects/student_portal3.png',
          '/images/projects/web-projects/student_portal4.png'
        ]
      },
      {
        name: 'LovneoPG Website',
        description: 'A professional PG (Paying Guest) and hostel booking website designed to provide comfortable living solutions with modern amenities. This platform offers a seamless user experience for finding and booking accommodation services.',
        features: [
          'Room Options: Single, Double, and Triple sharing accommodations with flexible pricing.',
          '24/7 Security: Round-the-clock security with CCTV surveillance for safety.',
          'Meal Services: Nutritious home-cooked meals served 3 times a day.',
          'High-Speed WiFi: Unlimited internet connectivity for work and study.',
          'Parking Facility: Secure parking for both two-wheelers and four-wheelers.',
          'Fitness Center & Housekeeping: Well-equipped gym and recreational facilities with regular cleaning.'
        ],
        technologies: ['Responsive Design', 'Interactive Elements', 'Contact Integration', 'Modern Styling'],
        link: 'https://lovneopg-website.web.app/',
        images: [
          '/images/projects/web-projects/LOvneo_pg1.png',
          '/images/projects/web-projects/Lovneopg_2.png'
        ]
      },
      {
        name: 'Hostel Booking',
        description: 'Introducing our newly launched hostel booking website, now live on Amazon Web Services! Designed with both hostel seekers and owners in mind, our platform offers a seamless and efficient booking experience.',
        features: [
          'Ease of Use: Effortlessly browse and book available rooms with just a few clicks.',
          'Real-Time Availability: Up-to-date room availability ensures you find the perfect spot instantly.',
          'User-Friendly Interface: Navigate through our intuitive design to find all the information you need quickly.',
          'Instant Notifications: Receive immediate booking alerts via Gmail, ensuring you never miss an opportunity.',
          'Efficient Order Management: Simplify your booking process and manage reservations effectively.',
          'Customer Acquisition: Attract more guests to your hostel with our streamlined system.'
        ],
        technologies: ['AWS S3', 'HTML/JS', 'Cloud Architecture'],
        link: 'http://svblux.s3-website-us-east-1.amazonaws.com/',
        images: [
          '/images/projects/web-projects/Web_Hostel booking site.png',
          '/images/projects/web-projects/web_booking page.png',
          '/images/projects/web-projects/web_contact us page.png'
        ]
      }
    ]
  }
};

export default function ProjectDetails({ id }) {
  const category = categoryData[id];

  if (!category) {
    return (
      <div className="section-block" style={{ paddingTop: '12rem', textAlign: 'center', minHeight: '80vh' }}>
        <h2>Category Not Found</h2>
        <a href="/" className="btn btn-primary" style={{ marginTop: '2rem' }}>Return Home</a>
      </div>
    );
  }

  return (
    <main style={{ paddingTop: '8rem', paddingBottom: '6rem', minHeight: '100vh', overflowX: 'hidden' }}>
      <section className="section-block" style={{ paddingTop: '2rem' }}>
        <a href="/" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)', marginBottom: '3rem', textDecoration: 'none', fontWeight: '500', transition: 'color 0.2s' }} className="hover:text-white">
          <ArrowLeft size={16} /> Back to Home
        </a>
        
        <div>
          <div className="eyebrow">Project Showcase</div>
          <h1 style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', marginBottom: '1rem', background: 'linear-gradient(135deg, #fff 30%, #a1a1aa 100%)', WebkitBackgroundClip: 'text', color: 'transparent', fontFamily: 'var(--font-outfit), Outfit' }}>
            {category.title}
          </h1>
          <p style={{ fontSize: '1.25rem', color: 'var(--accent-2)', marginBottom: '5rem', fontWeight: '500' }}>
            {category.subtitle}
          </p>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '5rem' }}>
            {category.projects.map((project) => (
              <div 
                key={project.name}
                style={{ 
                  background: 'var(--secondary)', 
                  padding: '3rem', 
                  borderRadius: '32px', 
                  border: '1px solid var(--border)',
                  position: 'relative',
                }}
              >
                <div style={{ position: 'absolute', top: 0, right: 0, width: '300px', height: '300px', background: 'radial-gradient(circle, rgba(94, 106, 210, 0.15) 0%, transparent 70%)', transform: 'translate(30%, -30%)', borderRadius: '50%', pointerEvents: 'none' }}></div>
                
                <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem', color: 'white' }}>{project.name}</h2>
                <p style={{ fontSize: '1.15rem', color: 'var(--text-muted)', lineHeight: '1.6', marginBottom: '2rem', maxWidth: '900px' }}>
                  {project.description}
                </p>

                {/* Horizontal Scroll Images */}
                {project.images && project.images.length > 0 && (
                  <div style={{ marginBottom: '3rem', position: 'relative' }}>
                    <div style={{ 
                      display: 'flex', 
                      gap: '1.5rem', 
                      overflowX: 'auto', 
                      paddingBottom: '1rem',
                      scrollbarWidth: 'thin',
                      scrollbarColor: 'var(--border) transparent',
                      padding: '1rem 0',
                    }}>
                      {project.images.map((imgSrc, i) => (
                        <div key={i} style={{ 
                          flex: '0 0 auto', 
                          width: project.isMobile ? '300px' : '600px', 
                          height: project.isMobile ? '600px' : '380px',
                          borderRadius: '20px', 
                          overflow: 'hidden',
                          border: '1px solid var(--border)',
                          boxShadow: '0 10px 30px rgba(0,0,0,0.5)',
                          background: '#000',
                          position: 'relative'
                        }}>
                          <Image
                            src={imgSrc}
                            alt={`${project.name} preview ${i+1}`}
                            fill
                            sizes={project.isMobile ? '300px' : '600px'}
                            style={{ objectFit: 'cover' }}
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', marginBottom: '2.5rem' }}>
                  <div style={{ background: 'rgba(0,0,0,0.3)', padding: '2rem', borderRadius: '20px', border: '1px solid rgba(255,255,255,0.05)' }}>
                    <h4 style={{ fontSize: '1.2rem', color: 'white', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <CheckCircle2 size={20} color="var(--accent-2)" /> Key Features
                    </h4>
                    <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                      {project.features.map(feature => (
                        <li key={feature} style={{ color: 'var(--text-muted)', fontSize: '1rem', lineHeight: '1.5', paddingLeft: '1.5rem', position: 'relative' }}>
                          <span style={{ position: 'absolute', left: 0, top: '8px', width: '6px', height: '6px', borderRadius: '50%', background: 'var(--accent)' }}></span>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div style={{ background: 'rgba(0,0,0,0.3)', padding: '2rem', borderRadius: '20px', border: '1px solid rgba(255,255,255,0.05)' }}>
                    <h4 style={{ fontSize: '1.2rem', color: 'white', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <Code2 size={20} color="var(--accent-2)" /> Tech Stack
                    </h4>
                    <div className="work-tags" style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
                      {project.technologies.map(tech => (
                        <span key={tech} style={{ padding: '0.5rem 1.25rem', background: 'rgba(255,255,255,0.05)', borderRadius: '999px', fontSize: '0.9rem', fontWeight: '600', border: '1px solid rgba(255,255,255,0.1)', color: 'white' }}>
                          {tech}
                        </span>
                      ))}
                    </div>
                    
                    {project.link && (
                      <div style={{ marginTop: '3rem' }}>
                        <a href={project.link} target="_blank" rel="noopener noreferrer" className="btn btn-primary" style={{ display: 'inline-flex', padding: '1rem 2rem', fontSize: '1rem', width: '100%' }}>
                          View Live Project <ExternalLink size={18} />
                        </a>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
